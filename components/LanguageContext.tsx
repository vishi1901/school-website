"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations = {
    en: {
        // Navbar
        "nav.home": "Home",
        "nav.about": "About Us",
        "nav.programs": "Programs",
        "nav.admissions": "Admissions",
        "nav.news": "News & Events",
        "nav.contact": "Contact",
        "nav.more": "More",
        "nav.faculty": "Faculty",
        "nav.gallery": "Gallery",
        "nav.testimonials": "Testimonials",

        // Branding
        "brand.babyland": "Babyland",
        "brand.english_school": "English School",

        // Hero
        "hero.tagline": "Big Dreams for Little Minds",
        "hero.cta_admissions": "Admissions Open",
        "hero.cta_explore": "Explore Programs",

        // Experience Section
        "exp.title": "Experience",
        "exp.school_name": "Babyland English School",
        "exp.about": "About Us",
        "exp.programs": "Programs",
        "exp.admissions": "Admissions",
        "exp.news": "News & Events",
        "exp.gallery": "Gallery",
        "exp.faculty": "Faculty",
        "exp.testimonials": "Testimonials",

        // Why Choose Us
        "why.title": "Why Choose Us?",
        "why.homely": "Homely Atmosphere",
        "why.homely_desc": "A safe, cozy environment perfect for early learners transitioning from home to school.",
        "why.creative": "Creative Curriculum",
        "why.creative_desc": "Focus on arts, crafts, and interactive learning to spark curiosity.",
        "why.personal": "Personal Attention",
        "why.personal_desc": "Small class sizes (40-50 students total) ensure every child gets the attention they deserve.",
    },
    hi: {
        // Navbar
        "nav.home": "होम",
        "nav.about": "हमारे बारे में",
        "nav.programs": "कार्यक्रम",
        "nav.admissions": "प्रवेश",
        "nav.news": "समाचार और कार्यक्रम",
        "nav.contact": "संपर्क",
        "nav.more": "अधिक",
        "nav.faculty": "शिक्षक",
        "nav.gallery": "गेलरी",
        "nav.testimonials": "प्रशंसापत्र",

        // Branding
        "brand.babyland": "बेबीलैंड",
        "brand.english_school": "इंग्लिश स्कूल",

        // Hero
        "hero.tagline": "नन्हे मन के लिए बड़े सपने",
        "hero.cta_admissions": "प्रवेश शुरू",
        "hero.cta_explore": "कार्यक्रम देखें",

        // Experience Section
        "exp.title": "अनुभव",
        "exp.school_name": "बेबीलैंड इंग्लिश स्कूल",
        "exp.about": "हमारे बारे में",
        "exp.programs": "कार्यक्रम",
        "exp.admissions": "प्रवेश",
        "exp.news": "समाचार",
        "exp.gallery": "गेलरी",
        "exp.faculty": "शिक्षक",
        "exp.testimonials": "प्रशंसापत्र",

        // Why Choose Us
        "why.title": "हमें क्यों चुनें?",
        "why.homely": "घर जैसा माहौल",
        "why.homely_desc": "घर से स्कूल में जाने वाले नन्हे बच्चों के लिए एक सुरक्षित और आरामदायक वातावरण।",
        "why.creative": "रचनात्मक पाठ्यक्रम",
        "why.creative_desc": "जिज्ञासा जगाने के लिए कला, शिल्प और इंटरैक्टिव शिक्षा पर ध्यान।",
        "why.personal": "व्यक्तिगत ध्यान",
        "why.personal_desc": "छोटी कक्षाएं (कुल 40-50 छात्र) यह सुनिश्चित करती हैं कि हर बच्चे को वो ध्यान मिले जिसके वे हकदार हैं।",
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('en');

    const t = (key: string) => {
        return translations[language][key as keyof typeof translations['en']] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
