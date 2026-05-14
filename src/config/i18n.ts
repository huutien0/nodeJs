import i18next from 'i18next';
import middleware from 'i18next-http-middleware';

// Import các file ngôn ngữ trực tiếp để tránh phụ thuộc fs/path phức tạp
import viTranslation from '../locales/vi/translation.json';
import enTranslation from '../locales/en/translation.json';

i18next
    .use(middleware.LanguageDetector)
    .init({
        resources: {
            vi: { translation: viTranslation },
            en: { translation: enTranslation }
        },
        fallbackLng: 'vi', // Ngôn ngữ mặc định
        preload: ['vi', 'en'],
        detection: {
            // Thứ tự ưu tiên xác định ngôn ngữ
            order: ['querystring', 'cookie', 'header'],
            caches: ['cookie'],
            lookupQuerystring: 'lang', // ví dụ: ?lang=en
            lookupHeader: 'accept-language' // header: Accept-Language: en
        }
    });

export default i18next;
