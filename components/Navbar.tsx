"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { useLanguage } from "./LanguageContext";
import { FaGlobe } from "react-icons/fa";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const dropdownRef = useRef<HTMLLIElement>(null);
    const { language, setLanguage, t } = useLanguage();

    const navLinks = [
        { name: t("nav.about"), href: "/about" },
        { name: t("nav.programs"), href: "/programs" },
        { name: t("nav.admissions"), href: "/admissions" },
        { name: t("nav.news"), href: "/news" },
        { name: t("nav.contact"), href: "/contact" },
    ];

    const moreLinks = [
        { name: t("nav.home"), href: "/" },
        { name: t("nav.faculty"), href: "/faculty" },
        { name: t("nav.gallery"), href: "/gallery" },
        { name: t("nav.testimonials"), href: "/testimonials" },
    ];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsMoreOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'hi' : 'en');
    };

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <div className={styles.logoAndToggle}>
                    <Link href="/" className={styles.logo} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Image src="/logo.png" alt="Babyland Logo" width={50} height={50} style={{ borderRadius: '50%' }} />
                        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1' }}>
                            <span style={{
                                fontFamily: language === 'hi' ? 'var(--font-baloo)' : 'var(--font-titan)',
                                fontSize: '1.5rem',
                                background: 'linear-gradient(to right, #3CA9F3, #F6C845, #E94336)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                letterSpacing: '1px',
                                fontWeight: language === 'hi' ? '800' : '400'
                            }}>
                                {t("brand.babyland")}
                            </span>
                            <span style={{
                                fontFamily: language === 'hi' ? 'var(--font-baloo)' : 'var(--font-titan)',
                                fontSize: '1rem',
                                background: 'linear-gradient(to right, #3CA9F3, #F6C845, #E94336)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                letterSpacing: '1px',
                                fontWeight: language === 'hi' ? '800' : '400'
                            }}>
                                {t("brand.english_school")}
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Desktop Menu */}
                <ul className={styles.desktopMenu}>
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link href={link.href} className={styles.navLink}>
                                {link.name}
                            </Link>
                        </li>
                    ))}

                    {/* More Dropdown */}
                    <li className={styles.dropdown} ref={dropdownRef} style={{ position: 'relative' }}>
                        <button
                            className={styles.dropdownButton}
                            onClick={() => setIsMoreOpen(!isMoreOpen)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '1rem', color: 'var(--foreground)' }}
                        >
                            {t("nav.more")} ▼
                        </button>
                        <div className={styles.dropdownContent} style={{
                            display: isMoreOpen ? 'block' : 'none',
                            position: 'absolute',
                            top: '100%',
                            right: 0,
                            backgroundColor: 'white',
                            minWidth: '160px',
                            boxShadow: '0px 8px 16px 0px rgba(0,0,0,0.2)',
                            zIndex: 1,
                            borderRadius: '8px',
                            padding: '10px 0'
                        }}>
                            {moreLinks.map((link) => (
                                <Link key={link.name} href={link.href} className={styles.dropdownLink} style={{
                                    color: 'black',
                                    padding: '12px 16px',
                                    textDecoration: 'none',
                                    display: 'block'
                                }}>
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </li>

                    {/* Language Switcher Desktop (Hidden) */}
                    <li style={{ display: 'none' }}>
                        <button
                            onClick={toggleLanguage}
                            style={{
                                background: 'rgba(255,255,255,0.5)',
                                border: '1px solid var(--border)',
                                borderRadius: '20px',
                                padding: '5px 12px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontSize: '0.9rem',
                                color: 'var(--foreground)',
                                marginLeft: '10px'
                            }}
                        >
                            <FaGlobe /> {language === 'en' ? 'Hindi' : 'English'}
                        </button>
                    </li>
                </ul>

                {/* Mobile Menu Button */}
                <div className={styles.mobileControls}>
                    <button
                        onClick={toggleLanguage}
                        style={{
                            display: 'none', // Hidden as per request
                            background: 'transparent',
                            border: 'none',
                            padding: '8px',
                            cursor: 'pointer',
                            alignItems: 'center',
                            fontSize: '1rem',
                            color: 'var(--foreground)',
                            marginRight: '0.5rem',
                            fontWeight: 'bold'
                        }}
                        aria-label="Switch Language"
                    >
                        {language === 'en' ? 'HI' : 'EN'}
                    </button>

                    <button
                        className={styles.hamburger}
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle Menu"
                    >
                        <div className={styles.bar}></div>
                        <div className={styles.bar}></div>
                        <div className={styles.bar}></div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`${styles.mobileMenu} ${isOpen ? styles.open : ""}`}>
                <button className={styles.closeButton} onClick={() => setIsOpen(false)}>
                    &times;
                </button>
                <div className={styles.mobileLinks}>
                    <span style={{ fontSize: '0.9rem', opacity: 0.6, marginBottom: '1rem', display: 'block' }}>MENU</span>
                    {moreLinks.concat(navLinks).map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={styles.mobileLink}
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}
