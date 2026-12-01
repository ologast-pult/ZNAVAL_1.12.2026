# Security Summary

**Reviewed Files**: 14
**Issues Resolved**: 5

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Committed Firebase Config & API Key | `.gitignore`, `firebase-applet-config.json`, `src/lib/firebase.ts` | 1–8 | `firebase-applet-config.json` (containing the Firebase API key) was tracked in git and directly imported, triggering repository secret alerts when pushed to GitHub. | High | Needs Follow-Up | Added `firebase-applet-config.json` to `.gitignore`, created `firebase-applet-config.example.json`, and updated `src/lib/firebase.ts` to read `VITE_FIREBASE_*` environment variables with an optional local config fallback. Previously committed history in GitHub still requires removing the tracked file from git history and rotating/restricting the exposed key. |
| Hardcoded reCAPTCHA Key & Project ID | `server.ts`, `api/verify-recaptcha.ts` | 17–25 | The reCAPTCHA site key and Google Cloud project ID were hardcoded directly in backend verification handlers. | Medium | Fixed | Moved both values to `process.env.RECAPTCHA_SITE_KEY` and `process.env.GOOGLE_CLOUD_PROJECT_ID` (documented in `.env.example`) and added string type validation for request inputs. |
| Server Key Bundled in Vite Config | `vite.config.ts` | 11–12 | `GEMINI_API_KEY` and `GOOGLE_MAPS_PLATFORM_KEY` were injected into client-side bundles via `define`, risking leakage of server keys if set. | High | Fixed | Removed the unused `define` key-injection block from `vite.config.ts`. |
| Wildcard CORS With Credentials | `api/verify-recaptcha.ts` | 5–7 | The stateless verification handler returned `Access-Control-Allow-Credentials: true` alongside `Access-Control-Allow-Origin: *`. | Low | Fixed | Removed `Access-Control-Allow-Credentials` and restricted allowed methods to `POST,OPTIONS`. |
| Unvalidated External Link Schemes | `src/utils.tsx`, `src/components/ListingDetail.tsx`, `src/components/VotingSection.tsx`, `src/components/ReviewSection.tsx` | — | User-supplied URLs (`cadastreUrl`, `presentationUrl`, `websiteUrl`, `contractUrl`) were bound directly to `<a href=...>` without protocol filtering. | Medium | Fixed | Added `sanitizeExternalUrl()` in `src/utils.tsx` to permit only `http:` and `https:` URLs and applied it across all external link bindings. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Environment Secrets | `.env.example`, `.gitignore` | Sensitive environment files and `firebase-applet-config.json` are excluded from git tracking, and `.env.example` lists only empty variable placeholders. |
| Firestore Access Rules | `firestore.rules` | Enforces authentication, ownership, schema validation, and admin verification on mutations; passes `@firebase/eslint-plugin-security-rules` with 0 errors. |
| HTML Rendering | `src/` | Uses React JSX text bindings without raw HTML injection (`dangerouslySetInnerHTML` / `innerHTML`). |

## PoC Verification

### 1. Eliminating Hardcoded reCAPTCHA & Server Key Exposure
#### Summary
| Field | Value |
|---|---|
| Issue Type | Hardcoded Keys & Client Bundle Secret Exposure |
| Impact | High |
| Affected File | `vite.config.ts:11`, `server.ts:17`, `api/verify-recaptcha.ts:22` |
| Test Scenario | Building the frontend with `GEMINI_API_KEY` set in `.env`, or inspecting `server.ts` / `api/verify-recaptcha.ts` for literal `6Lc...` / `AIza...` keys. |

#### How It Was Fixed
Removed `process.env.GEMINI_API_KEY` from Vite's client `define` map, excluded `firebase-applet-config.json` from `.gitignore`, and switched reCAPTCHA handlers to read `process.env.RECAPTCHA_SITE_KEY` and `process.env.GOOGLE_CLOUD_PROJECT_ID`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Vite builds the frontend bundle via `vite.config.ts` | No `define` replacement exists for `GEMINI_API_KEY` |
| 2 | `POST /api/verify-recaptcha` arrives at `server.ts:15` | `token` and `action` are validated as trimmed strings; keys are read from `process.env` |
| 3 | `src/lib/firebase.ts:19` resolves Firebase config | Uses `import.meta.env.VITE_FIREBASE_*` first, or gitignored local `firebase-applet-config.json` if present |
| 4 | Final result | **Handled Safely** |

#### Conclusion
**Fix Verified** — No literal API keys or server secrets are embedded in client bundles or committed backend source files.

### 2. Blocking Unsafe Schemes in User-Supplied External URLs
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unsafe URL Scheme in Anchor Binding |
| Impact | Medium |
| Affected File | `src/components/ListingDetail.tsx:506`, `src/components/VotingSection.tsx:685`, `src/components/ReviewSection.tsx:348` |
| Test Scenario | A listing or review record containing `cadastreUrl: "javascript:alert(1)"` |

#### How It Was Fixed
Added `sanitizeExternalUrl()` in `src/utils.tsx` using `new URL()` and checking `parsed.protocol === 'http:' || parsed.protocol === 'https:'` before rendering any external anchor link.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | `listing.cadastreUrl` (`"javascript:alert(1)"`) is passed to `sanitizeExternalUrl()` in `ListingDetail.tsx:502` | Enters `src/utils.tsx:94` |
| 2 | `new URL("javascript:alert(1)")` yields `parsed.protocol === "javascript:"` | Fails the `http:`/`https:` allowlist check and returns `undefined` |
| 3 | Conditional render evaluates `{sanitizeExternalUrl(listing.cadastreUrl) && ...}` | Link element is not rendered in the DOM |
| 4 | Final result | **Handled Safely** |

#### Conclusion
**Fix Verified** — Non-HTTP(S) schemes such as `javascript:` and `data:` are rejected before reaching DOM `href` attributes.
