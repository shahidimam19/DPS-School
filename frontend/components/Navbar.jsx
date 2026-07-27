'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/academics', label: 'Academics' },
    { href: '/faculty', label: 'Faculty' },
    { href: '/admissions', label: 'Admissions' },
    { href: '/results', label: 'Results' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/events', label: 'Events' },
    { href: '/noticeboard', label: 'Notices' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => { setIsOpen(false); }, [pathname]);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            {/* Top bar */}
            <div className={styles.topBar}>
                <div className="container">
                    <div className={styles.topBarContent}>
                        <div className={styles.topBarLeft}>
                            <span>📞 +91-XXXXXXXXXX</span>
                            <span>✉️ info@bdspublicschool.edu.in</span>
                        </div>
                        <div className={styles.topBarRight}>
                            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">📘 Facebook</a>
                            <Link href="/admin/login" className={styles.adminLink}>🔐 Admin Portal</Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main navbar */}
            <div className={styles.mainNav}>
                <div className="container">
                    <div className={styles.navContent}>
                        {/* Logo */}
                        <Link href="/" className={styles.logo}>
                            <div className={styles.logoIcon}>
                                <span className={styles.logoInitials}>BDS</span>
                            </div>
                            <div className={styles.logoText}>
                                <span className={styles.schoolName}>B.D.S. Public School</span>
                                <span className={styles.schoolTagline}>Madarpur, Bihar</span>
                            </div>
                        </Link>

                        {/* Desktop links */}
                        <ul className={styles.navLinks}>
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`${styles.navLink} ${pathname === link.href ? styles.active : ''}`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Mobile toggle */}
                        <button className={styles.hamburger} onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
                            <span className={`${styles.bar} ${isOpen ? styles.barOpen1 : ''}`}></span>
                            <span className={`${styles.bar} ${isOpen ? styles.barOpen2 : ''}`}></span>
                            <span className={`${styles.bar} ${isOpen ? styles.barOpen3 : ''}`}></span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            <div className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}>
                <ul>
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={`${styles.mobileLink} ${pathname === link.href ? styles.mobileLinkActive : ''}`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link href="/admin/login" className={`${styles.mobileLink} ${styles.mobileLinkAdmin}`}>🔐 Admin Portal</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
