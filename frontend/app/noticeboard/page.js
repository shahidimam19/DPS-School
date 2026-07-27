'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';
import { API_BASE, formatDate } from '@/lib/api';

const CATS = ['General', 'Exam', 'Holiday', 'Event', 'Admission', 'Other'];
const priorityColors = { Low: 'tag-blue', Normal: 'tag-blue', High: 'tag-gold', Urgent: 'tag-red' };

export default function NoticeBoardPage() {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchNotices = async (cat = activeCategory, p = page) => {
        setLoading(true);
        try {
            const params = new URLSearchParams({ limit: 10, page: p });
            if (cat) params.append('category', cat);
            const res = await fetch(`${API_BASE}/notices?${params}`);
            const data = await res.json();
            if (data.success) { setNotices(data.data); setTotalPages(data.pages || 1); }
        } catch { } finally { setLoading(false); }
    };

    useEffect(() => { fetchNotices(); }, []);

    const handleCat = (cat) => { setActiveCategory(cat); setPage(1); fetchNotices(cat, 1); };

    return (
        <div>
            <div className="page-hero">
                <h1>Notice Board</h1>
                <p>Stay informed with the latest school announcements, exam schedules, and updates</p>
                <div className="breadcrumb"><a href="/">Home</a> &rsaquo; Notice Board</div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div className={styles.filterBar}>
                        <button onClick={() => handleCat('')} className={`${styles.filterBtn} ${!activeCategory ? styles.active : ''}`}>All</button>
                        {CATS.map(c => <button key={c} onClick={() => handleCat(c)} className={`${styles.filterBtn} ${activeCategory === c ? styles.active : ''}`}>{c}</button>)}
                    </div>

                    {loading ? <div className="loading-container"><div className="spinner"></div></div> :
                        notices.length === 0 ? <div className="empty-state"><div className="icon">📋</div><p>No notices found.</p></div> : (
                            <div className={styles.noticeList}>
                                {notices.map(n => (
                                    <div key={n._id} className={styles.noticeCard}>
                                        <div className={styles.noticeLeft}>
                                            <div className={styles.noticeMeta}>
                                                <span className={`tag ${priorityColors[n.priority] || 'tag-blue'}`}>{n.category}</span>
                                                {n.priority === 'Urgent' && <span className="tag tag-red">🔴 Urgent</span>}
                                                {n.priority === 'High' && <span className="tag tag-gold">⚠️ High Priority</span>}
                                            </div>
                                            <h3 className={styles.noticeTitle}>{n.title}</h3>
                                            <p className={styles.noticeContent}>{n.content}</p>
                                            <div className={styles.noticeFoot}>
                                                <span>📅 {formatDate(n.createdAt)}</span>
                                                <span>✍️ {n.postedBy}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                    {totalPages > 1 && (
                        <div className={styles.pagination}>
                            <button onClick={() => { const p = page - 1; setPage(p); fetchNotices(activeCategory, p); }} disabled={page === 1} className={styles.pageBtn}>← Prev</button>
                            <span>Page {page} of {totalPages}</span>
                            <button onClick={() => { const p = page + 1; setPage(p); fetchNotices(activeCategory, p); }} disabled={page === totalPages} className={styles.pageBtn}>Next →</button>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
