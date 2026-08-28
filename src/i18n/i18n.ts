// src/i18n/i18n.ts
import { translations, type Language } from './translations';

export const getCurrentLanguage = (): Language => {
    if (typeof localStorage !== 'undefined') {
        const stored = localStorage.getItem('softify_lang');
        if (stored === 'en' || stored === 'es') return stored;
    }
    return 'es';
};

export const setLanguage = (lang: Language): void => {
    if (typeof localStorage !== 'undefined') {
        localStorage.setItem('softify_lang', lang);
    }

    document.documentElement.lang = lang;

    // Translate all DOM elements with data-i18n attribute
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach((el) => {
        const key = el.getAttribute('data-i18n') as keyof typeof translations;
        if (key && translations[key]) {
            const translatedText = translations[key][lang];
            if (translatedText) {
                el.textContent = translatedText;
            }
        }
    });

    // Update language toggle button indicators
    document.querySelectorAll('.current-lang-indicator').forEach((indicator) => {
        indicator.textContent = lang.toUpperCase();
    });

    const label = document.getElementById('current-lang-label');
    if (label) {
        label.innerText = lang.toUpperCase();
    }

    // Dispatch global event for custom components
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
};
