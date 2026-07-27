'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './admin.module.css';

const adminLinks = [
    { href: '/admin', icon: '📊', label: 'Dashboard', exact: true },
    { href: '/admin/notices', icon: '📋', label: 'Notices' },
    { href: '/admin/events', icon: '🗓️', label: 'Events' },
    { href: '/admin/gallery', icon: '🖼️', label: 'Gallery' },
    { href: '/admin/teachers', icon: '👨‍🏫', label: 'Teachers' },
    { href: '/admin/students', icon: '👨‍🎓', label: 'Students' },
    { href: '/admin/admissions', icon: '📩', label: 'Admissions' },
    { href: '/admin/results', icon: '📝', label: 'Results' },
];

export default function AdminLayout({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = useState(null);
    const [checked, setChecked] = useState(false);

    useEffect(() => {
        if (pathname === '/admin/login') { setChecked(true); return; }
        const token = localStorage.getItem('bds_admin_token');
        const savedUser = localStorage.getItem('bds_admin_user');
        if (!token) { router.push('/admin/login'); return; }
        if (savedUser) setUser(JSON.parse(savedUser));
        setChecked(true);
    }, [pathname]);

    const handleLogout = () => {
        localStorage.removeItem('bds_admin_token');
        localStorage.removeItem('bds_admin_user');
        router.push('/admin/login');
    };

    if (!checked) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner"></div></div>;
    if (pathname === '/admin/login') return children;

    const isActive = (link) => link.exact ? pathname === link.href : pathname.startsWith(link.href) && !link.exact;

    return (
        <div className={styles.adminLayout}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.sidebarLogo}>
                    <div className={styles.sideLogoIcon}>BDS</div>
                    <div>
                        <div className={styles.sideSchoolName}>B.D.S. School</div>
                        <div className={styles.sideTagline}>Admin Panel</div>
                    </div>
                </div>
                <nav className={styles.sideNav}>
                    {adminLinks.map(link => (
                        <Link key={link.href} href={link.href} className={`${styles.sideLink} ${isActive(link) ? styles.sideLinkActive : ''}`}>
                            <span className={styles.sideLinkIcon}>{link.icon}</span>
                            <span>{link.label}</span>
                        </Link>
                    ))}
                </nav>
                <div className={styles.sideBottom}>
                    <div className={styles.userInfo}>
                        <div className={styles.userAvatar}>👤</div>
                        <div>
                            <div className={styles.userName}>{user?.username || 'Admin'}</div>
                            <div className={styles.userRole}>Administrator</div>
                        </div>
                    </div>
                    <div className={styles.sideActions}>
                        <a href="/" target="_blank" className={styles.sideAction}>🌐 View Site</a>
                        <button onClick={handleLogout} className={styles.sideAction}>🚪 Logout</button>
                    </div>
                </div>
            </aside>

            {/* Main content */}
            <main className={styles.adminMain}>{children}</main>
        </div>
    );
}
