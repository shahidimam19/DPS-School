import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className={styles.footer}>
            <div className={styles.footerMain}>
                <div className="container">
                    <div className={styles.footerGrid}>
                        {/* About */}
                        <div className={styles.footerCol}>
                            <div className={styles.footerLogo}>
                                <div className={styles.logoIcon}><span>BDS</span></div>
                                <div>
                                    <div className={styles.schoolName}>B.D.S. Public School</div>
                                    <div className={styles.tagline}>Madarpur, Bihar</div>
                                </div>
                            </div>
                            <p className={styles.about}>Shaping young minds with quality education, values, and holistic development since our founding in Madarpur, Bihar.</p>
                            <div className={styles.socialLinks}>
                                <a href="#" className={styles.socialBtn}>FB</a>
                                <a href="#" className={styles.socialBtn}>YT</a>
                                <a href="#" className={styles.socialBtn}>IG</a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className={styles.footerCol}>
                            <h4 className={styles.colTitle}>Quick Links</h4>
                            <ul className={styles.linkList}>
                                {[['/', 'Home'], ['/about', 'About Us'], ['/academics', 'Academics'], ['/admissions', 'Admissions'], ['/faculty', 'Our Faculty'], ['/results', 'Results']].map(([href, label]) => (
                                    <li key={href}><Link href={href}>{label}</Link></li>
                                ))}
                            </ul>
                        </div>

                        {/* School Info */}
                        <div className={styles.footerCol}>
                            <h4 className={styles.colTitle}>Information</h4>
                            <ul className={styles.linkList}>
                                {[['/gallery', 'Photo Gallery'], ['/events', 'Events'], ['/noticeboard', 'Notice Board'], ['/contact', 'Contact Us'], ['/admin/login', 'Admin Portal']].map(([href, label]) => (
                                    <li key={href}><Link href={href}>{label}</Link></li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div className={styles.footerCol}>
                            <h4 className={styles.colTitle}>Contact</h4>
                            <div className={styles.contactInfo}>
                                <div className={styles.contactItem}>
                                    <span className={styles.contactIcon}>📍</span>
                                    <span>Madarpur, Bihar, India</span>
                                </div>
                                <div className={styles.contactItem}>
                                    <span className={styles.contactIcon}>📞</span>
                                    <span>+91-XXXXXXXXXX</span>
                                </div>
                                <div className={styles.contactItem}>
                                    <span className={styles.contactIcon}>✉️</span>
                                    <span>info@bdspublicschool.edu.in</span>
                                </div>
                                <div className={styles.contactItem}>
                                    <span className={styles.contactIcon}>🕐</span>
                                    <span>Mon–Sat: 8:00 AM – 3:30 PM</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.footerBottom}>
                <div className="container">
                    <p>© {year} B.D.S. Public School, Madarpur, Bihar. All rights reserved.</p>
                    <p>Empowering students through education, character, and excellence.</p>
                </div>
            </div>
        </footer>
    );
}
