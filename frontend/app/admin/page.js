'use client';
import { useState, useEffect } from 'react';
import styles from './admin.module.css';
import { API_BASE, getAuthHeaders, formatDate } from '@/lib/api';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ notices: 0, events: 0, teachers: 0, admissions: 0, contacts: 0, results: 0 });
    const [recentNotices, setRecentNotices] = useState([]);
    const [recentAdmissions, setRecentAdmissions] = useState([]);
    const [user, setUser] = useState({ username: 'Admin' });

    useEffect(() => {
        const u = JSON.parse(localStorage.getItem('bds_admin_user') || '{}');
        setUser(u);
        const h = { Authorization: `Bearer ${localStorage.getItem('bds_admin_token')}` };
        const fetchData = async () => {
            try {
                const [notRes, evRes, tchRes, admRes, conRes, resRes] = await Promise.all([
                    fetch(`${API_BASE}/notices/all`, { headers: h }),
                    fetch(`${API_BASE}/events/all`, { headers: h }),
                    fetch(`${API_BASE}/teachers/all`, { headers: h }),
                    fetch(`${API_BASE}/admissions`, { headers: h }),
                    fetch(`${API_BASE}/contact`, { headers: h }),
                    fetch(`${API_BASE}/results/all`, { headers: h }),
                ]);
                const [notData, evData, tchData, admData, conData, resData] = await Promise.all([notRes.json(), evRes.json(), tchRes.json(), admRes.json(), conRes.json(), resRes.json()]);
                setStats({
                    notices: notData.data?.length || 0,
                    events: evData.data?.length || 0,
                    teachers: tchData.data?.length || 0,
                    admissions: admData.data?.length || 0,
                    contacts: conData.data?.length || 0,
                    results: resData.data?.length || 0,
                });
                if (notData.data) setRecentNotices(notData.data.slice(0, 5));
                if (admData.data) setRecentAdmissions(admData.data.slice(0, 5));
            } catch (e) { console.error(e); }
        };
        fetchData();
    }, []);

    const statCards = [
        { label: 'Total Notices', value: stats.notices, icon: '📋', color: 'var(--primary)', link: '/admin/notices' },
        { label: 'Events', value: stats.events, icon: '🗓️', color: 'var(--accent)', link: '/admin/events' },
        { label: 'Teachers', value: stats.teachers, icon: '👨‍🏫', color: 'var(--success)', link: '/admin/teachers' },
        { label: 'Admissions', value: stats.admissions, icon: '📩', color: 'var(--error)', link: '/admin/admissions' },
        { label: 'Messages', value: stats.contacts, icon: '✉️', color: 'purple', link: '/admin/contact' },
        { label: 'Results', value: stats.results, icon: '📝', color: 'var(--primary-light)', link: '/admin/results' },
    ];

    return (
        <div className={styles.adminPage}>
            <div className={styles.adminHeader}>
                <div>
                    <h1 className={styles.adminTitle}>🏫 Dashboard</h1>
                    <p className={styles.adminSubtitle}>Welcome back, {user.username}! Here's an overview of your school.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginBottom: 36 }}>
                {statCards.map((s, i) => (
                    <a key={i} href={s.link} style={{ textDecoration: 'none' }}>
                        <div className={styles.statBox} style={{ borderLeftColor: s.color, transition: 'all 0.2s', cursor: 'pointer' }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                <span style={{ fontSize: 32 }}>{s.icon}</span>
                                <span style={{ fontFamily: 'Poppins', fontSize: 36, fontWeight: 800, color: s.color }}>{s.value}</span>
                            </div>
                            <div className={styles.statBoxLabel}>{s.label}</div>
                        </div>
                    </a>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
                <div className={styles.adminCard}>
                    <div className={styles.adminCardHead}><h3>📋 Recent Notices</h3><a href="/admin/notices" className="btn btn-outline btn-sm">Manage</a></div>
                    <div className={styles.adminCardBody}>
                        {recentNotices.length === 0 ? <div className="empty-state" style={{ padding: '20px' }}><p>No notices yet.</p></div> :
                            recentNotices.map(n => (
                                <div key={n._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--gray-100)', gap: 12 }}>
                                    <div>
                                        <span className={`tag ${n.priority === 'Urgent' ? 'tag-red' : n.priority === 'High' ? 'tag-gold' : 'tag-blue'}`} style={{ fontSize: 11 }}>{n.category}</span>
                                        <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-800)', marginTop: 4 }}>{n.title}</p>
                                        <p style={{ fontSize: 12, color: 'var(--gray-400)' }}>{formatDate(n.createdAt)}</p>
                                    </div>
                                    <span style={{ fontSize: 11, color: n.isActive ? 'var(--success)' : 'var(--error)', fontWeight: 700 }}>{n.isActive ? '●ACTIVE' : '●INACTIVE'}</span>
                                </div>
                            ))}
                    </div>
                </div>
                <div className={styles.adminCard}>
                    <div className={styles.adminCardHead}><h3>📩 Recent Admissions</h3><a href="/admin/admissions" className="btn btn-outline btn-sm">Manage</a></div>
                    <div className={styles.adminCardBody}>
                        {recentAdmissions.length === 0 ? <div className="empty-state" style={{ padding: '20px' }}><p>No applications yet.</p></div> :
                            recentAdmissions.map(a => (
                                <div key={a._id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--gray-100)', alignItems: 'center' }}>
                                    <div>
                                        <p style={{ fontSize: 14, fontWeight: 600 }}>{a.studentName}</p>
                                        <p style={{ fontSize: 13, color: 'var(--gray-400)' }}>{a.applyingForClass} • {a.guardianPhone}</p>
                                    </div>
                                    <span className={`tag ${a.status === 'Approved' ? 'tag-green' : a.status === 'Rejected' ? 'tag-red' : a.status === 'Under Review' ? 'tag-gold' : 'tag-blue'}`}>{a.status}</span>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
