'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';
import { API_BASE, formatDate, isUpcoming } from '@/lib/api';

export default function EventsPage() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE}/events`).then(r => r.json()).then(d => d.success && setEvents(d.data)).catch(() => { }).finally(() => setLoading(false));
    }, []);

    const upcoming = events.filter(e => isUpcoming(e.date));
    const past = events.filter(e => !isUpcoming(e.date));

    const catColors = { Academic: 'tag-blue', Sports: 'tag-green', Cultural: 'tag-purple', Annual: 'tag-gold', Other: 'tag-blue' };

    return (
        <div>
            <div className="page-hero">
                <h1>Events</h1>
                <p>Stay updated on all upcoming and past school events and activities</p>
                <div className="breadcrumb"><a href="/">Home</a> &rsaquo; Events</div>
            </div>

            <section className="section-padding">
                <div className="container">
                    {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
                        <>
                            {upcoming.length > 0 && (
                                <>
                                    <div className="section-header" style={{ textAlign: 'left', marginBottom: 32 }}>
                                        <div className="badge">Coming Up</div>
                                        <h2>Upcoming Events</h2>
                                    </div>
                                    <div className={styles.eventGrid}>
                                        {upcoming.map(ev => (
                                            <div key={ev._id} className={`${styles.eventCard} ${styles.upcomingCard}`}>
                                                <div className={styles.upcomingBadge}>UPCOMING</div>
                                                <div className={styles.eventDateBox}>
                                                    <span className={styles.day}>{new Date(ev.date).getDate()}</span>
                                                    <span className={styles.month}>{new Date(ev.date).toLocaleDateString('en-IN', { month: 'short' })}</span>
                                                    <span className={styles.year}>{new Date(ev.date).getFullYear()}</span>
                                                </div>
                                                <div className={styles.eventBody}>
                                                    <span className={`tag ${catColors[ev.category] || 'tag-blue'}`}>{ev.category}</span>
                                                    <h3>{ev.title}</h3>
                                                    <p>{ev.description}</p>
                                                    <div className={styles.eventMeta}>
                                                        <span>📍 {ev.venue}</span>
                                                        <span>📅 {formatDate(ev.date)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {past.length > 0 && (
                                <div style={{ marginTop: 60 }}>
                                    <div className="section-header" style={{ textAlign: 'left', marginBottom: 32 }}>
                                        <div className="badge">Archive</div>
                                        <h2>Past Events</h2>
                                    </div>
                                    <div className={styles.eventGrid}>
                                        {past.map(ev => (
                                            <div key={ev._id} className={styles.eventCard}>
                                                <div className={styles.eventDateBox} style={{ opacity: 0.6 }}>
                                                    <span className={styles.day}>{new Date(ev.date).getDate()}</span>
                                                    <span className={styles.month}>{new Date(ev.date).toLocaleDateString('en-IN', { month: 'short' })}</span>
                                                    <span className={styles.year}>{new Date(ev.date).getFullYear()}</span>
                                                </div>
                                                <div className={styles.eventBody}>
                                                    <span className={`tag ${catColors[ev.category] || 'tag-blue'}`}>{ev.category}</span>
                                                    <h3>{ev.title}</h3>
                                                    <p>{ev.description}</p>
                                                    <div className={styles.eventMeta}><span>📍 {ev.venue}</span></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {events.length === 0 && <div className="empty-state"><div className="icon">🗓️</div><p>No events found. Check back soon!</p></div>}
                        </>
                    )}
                </div>
            </section>
        </div>
    );
}
