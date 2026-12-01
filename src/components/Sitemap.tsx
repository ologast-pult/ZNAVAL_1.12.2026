import React from 'react';
import { ArrowLeft, Map, Globe, Building2, ShieldCheck, Vote, FileText, Mail, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface SitemapLink {
  label: string;
  to: string;
  description: string;
  external?: boolean;
}

interface SitemapSection {
  title: string;
  icon: React.ReactNode;
  links: SitemapLink[];
}

interface SitemapContent {
  title: string;
  subtitle: string;
  back: string;
  sections: SitemapSection[];
}

const getContentByLang = (lang: string): SitemapContent => {
  if (lang === 'en') {
    return {
      title: 'Sitemap',
      subtitle: 'Complete directory of ZNAVAL Archive editions, property categories, and service pages.',
      back: 'Back',
      sections: [
        {
          title: 'Main Archive & Categories',
          icon: <Building2 size={18} className="text-[#7a1b1b]" />,
          links: [
            { label: 'All Listings', to: '/en', description: 'Main property archive feed and interactive map' },
            { label: 'Real Estate', to: '/en?category=%D0%9D%D0%B5%D0%B4%D0%B2%D0%B8%D0%B6%D0%B8%D0%BC%D0%BE%D1%81%D1%82%D1%8C', description: 'Apartments, houses, rooms, land, and commercial spaces' },
            { label: 'Rent', to: '/en?transaction=rent', description: 'Properties available for long-term or short-term rent' },
            { label: 'Sale', to: '/en?transaction=sale', description: 'Properties listed for purchase' },
            { label: 'Residents', to: '/en?category=%D0%A0%D0%B5%D0%B7%D0%B8%D0%B4%D0%B5%D0%BD%D1%82', description: 'Verified resident reports and firsthand housing reviews' },
            { label: 'Voting & Estate Ratings', to: '/en?category=%D0%93%D0%BE%D0%BB%D0%BE%D1%81%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5', description: 'Community polls and residential complex ratings' },
          ],
        },
        {
          title: 'Language Editions',
          icon: <Globe size={18} className="text-[#7a1b1b]" />,
          links: [
            { label: 'Čeština (/cs)', to: '/cs', description: 'Czech edition of ZNAVAL Archive' },
            { label: 'Русский (/ru)', to: '/ru', description: 'Russian edition of ZNAVAL Archive' },
            { label: 'English (/en)', to: '/en', description: 'English edition of ZNAVAL Archive' },
          ],
        },
        {
          title: 'Documents & Information',
          icon: <FileText size={18} className="text-[#7a1b1b]" />,
          links: [
            { label: 'Privacy Policy', to: '/en/privacy', description: 'Personal data processing and user rights' },
            { label: 'Terms of Use', to: '/en/terms', description: 'Archive rules, verification standards, and disclaimers' },
            { label: 'Contacts', to: '/en/contacts', description: 'Editorial & support contact channels' },
            { label: 'XML Sitemap', to: '/sitemap.xml', description: 'Machine-readable sitemap for search engines', external: true },
          ],
        },
      ],
    };
  }

  if (lang === 'cs') {
    return {
      title: 'Mapa stránek',
      subtitle: 'Kompletní přehled sekcí archivu ZNAVAL, kategorií nemovitostí a informačních stránek.',
      back: 'Zpět',
      sections: [
        {
          title: 'Hlavní archiv a kategorie',
          icon: <Building2 size={18} className="text-[#7a1b1b]" />,
          links: [
            { label: 'Všechny nabídky', to: '/cs', description: 'Hlavní katalog nemovitostí a interaktivní mapa' },
            { label: 'Nemovitosti', to: '/cs?category=%D0%9D%D0%B5%D0%B4%D0%B2%D0%B8%D0%B6%D0%B8%D0%BC%D0%BE%D1%81%D1%82%D1%8C', description: 'Byty, domy, pokoje, pozemky a komerční prostory' },
            { label: 'Pronájem', to: '/cs?transaction=rent', description: 'Nabídky nemovitostí k pronájmu' },
            { label: 'Prodej', to: '/cs?transaction=sale', description: 'Nabídky nemovitostí ke koupi' },
            { label: 'Rezidenti', to: '/cs?category=%D0%A0%D0%B5%D0%B7%D0%B8%D0%B4%D0%B5%D0%BD%D1%82', description: 'Zkušenosti obyvatel a ověřené recenze' },
            { label: 'Hlasování a hodnocení', to: '/cs?category=%D0%93%D0%BE%D0%BB%D0%BE%D1%81%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5', description: 'Komunitní ankety a hodnocení rezidenčních projektů' },
          ],
        },
        {
          title: 'Jazykové verze',
          icon: <Globe size={18} className="text-[#7a1b1b]" />,
          links: [
            { label: 'Čeština (/cs)', to: '/cs', description: 'Česká verze archivu ZNAVAL' },
            { label: 'Русский (/ru)', to: '/ru', description: 'Ruská verze archivu ZNAVAL' },
            { label: 'English (/en)', to: '/en', description: 'Anglická verze archivu ZNAVAL' },
          ],
        },
        {
          title: 'Dokumenty a informace',
          icon: <FileText size={18} className="text-[#7a1b1b]" />,
          links: [
            { label: 'Zásady ochrany osobních údajů', to: '/cs/privacy', description: 'Pravidla zpracování osobních údajů' },
            { label: 'Podmínky použití', to: '/cs/terms', description: 'Pravidla archivu a odpovědnost uživatelů' },
            { label: 'Kontakty', to: '/cs/contacts', description: 'Kontaktní údaje redakce a podpory' },
            { label: 'XML Sitemap', to: '/sitemap.xml', description: 'Strojově čitelná mapa stránek pro vyhledávače', external: true },
          ],
        },
      ],
    };
  }

  return {
    title: 'Карта сайта',
    subtitle: 'Полный указатель разделов Цифрового Архива ZNAVAL, категорий недвижимости и сервисных страниц.',
    back: 'Назад',
    sections: [
      {
        title: 'Основной архив и категории',
        icon: <Building2 size={18} className="text-[#7a1b1b]" />,
        links: [
          { label: 'Все объявления', to: '/ru', description: 'Главная лента архива недвижимости и интерактивная карта' },
          { label: 'Недвижимость', to: '/ru?category=%D0%9D%D0%B5%D0%B4%D0%B2%D0%B8%D0%B6%D0%B8%D0%BC%D0%BE%D1%81%D1%82%D1%8C', description: 'Квартиры, дома, комнаты, участки и коммерция' },
          { label: 'Аренда', to: '/ru?transaction=rent', description: 'Объекты, доступные для аренды' },
          { label: 'Покупка', to: '/ru?transaction=sale', description: 'Объекты недвижимости на продажу' },
          { label: 'Резидент', to: '/ru?category=%D0%A0%D0%B5%D0%B7%D0%B8%D0%B4%D0%B5%D0%BD%D1%82', description: 'Отзывы жильцов и свидетельства резидентов' },
          { label: 'Голосование и рейтинги ЖК', to: '/ru?category=%D0%93%D0%BE%D0%BB%D0%BE%D1%81%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5', description: 'Общественные опросы и рейтинг жилых комплексов' },
        ],
      },
      {
        title: 'Языковые редакции',
        icon: <Globe size={18} className="text-[#7a1b1b]" />,
        links: [
          { label: 'Čeština (/cs)', to: '/cs', description: 'Чешская редакция архива ZNAVAL' },
          { label: 'Русский (/ru)', to: '/ru', description: 'Русская редакция архива ZNAVAL' },
          { label: 'English (/en)', to: '/en', description: 'Английская редакция архива ZNAVAL' },
        ],
      },
      {
        title: 'Документы и информация',
        icon: <FileText size={18} className="text-[#7a1b1b]" />,
        links: [
          { label: 'Политика конфиденциальности', to: '/ru/privacy', description: 'Порядок обработки персональных данных' },
          { label: 'Условия использования', to: '/ru/terms', description: 'Правила публикации и верификации в архиве' },
          { label: 'Контакты', to: '/ru/contacts', description: 'Связь с редакцией и поддержкой ZNAVAL' },
          { label: 'XML Sitemap', to: '/sitemap.xml', description: 'Машиночитаемая карта сайта для поисковых систем', external: true },
        ],
      },
    ],
  };
};

export const Sitemap: React.FC = () => {
  const navigate = useNavigate();
  const { lang } = useParams<{ lang: string }>();
  const { i18n } = useTranslation();

  const currentLang = (lang && ['ru', 'en', 'cs'].includes(lang))
    ? lang
    : (i18n.language?.startsWith('ru') ? 'ru' : i18n.language?.startsWith('en') ? 'en' : 'cs');

  const content = getContentByLang(currentLang);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-4 py-8"
    >
      <div className="bg-white border-2 border-black p-6 md:p-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-black pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#7a1b1b] text-white border border-black">
              <Map size={24} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tighter">
                {content.title}
              </h1>
              <p className="text-xs text-gray-600 mt-1 normal-case font-sans">
                {content.subtitle}
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate(`/${currentLang}`)}
            className="flex items-center gap-2 px-4 py-2 border-2 border-black text-xs font-black uppercase bg-white hover:bg-[#fff5f5] hover:text-[#7a1b1b] hover:border-[#7a1b1b] transition-all cursor-pointer"
          >
            <ArrowLeft size={16} />
            {content.back}
          </button>
        </div>

        <div className="space-y-8">
          {content.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-lg font-black uppercase tracking-tight flex items-center gap-2 border-b border-black/20 pb-2">
                {section.icon}
                <span>{section.title}</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {section.links.map((item, linkIdx) => (
                  item.external ? (
                    <a
                      key={linkIdx}
                      href={item.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 border border-black bg-paper-light/40 hover:bg-[#fff5f5] hover:border-[#7a1b1b] transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-black uppercase text-black group-hover:text-[#7a1b1b]">
                          {item.label}
                        </span>
                        <ExternalLink size={14} className="text-gray-500 group-hover:text-[#7a1b1b]" />
                      </div>
                      <p className="text-xs text-gray-600 mt-1 font-sans normal-case">
                        {item.description}
                      </p>
                    </a>
                  ) : (
                    <Link
                      key={linkIdx}
                      to={item.to}
                      className="block p-3 border border-black bg-paper-light/40 hover:bg-[#fff5f5] hover:border-[#7a1b1b] transition-all group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-black uppercase text-black group-hover:text-[#7a1b1b]">
                          {item.label}
                        </span>
                        <ShieldCheck size={14} className="opacity-0 group-hover:opacity-100 text-[#7a1b1b] transition-opacity" />
                      </div>
                      <p className="text-xs text-gray-600 mt-1 font-sans normal-case">
                        {item.description}
                      </p>
                    </Link>
                  )
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-8 pt-4 border-t border-black/20 flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans text-gray-500">
          <span className="flex items-center gap-1.5">
            <Vote size={14} className="text-[#7a1b1b]" />
            ZNAVAL ARCHIVE
          </span>
          <Link to={`/${currentLang}/contacts`} className="flex items-center gap-1 hover:text-[#7a1b1b] underline">
            <Mail size={12} />
            info@znaval.com
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
