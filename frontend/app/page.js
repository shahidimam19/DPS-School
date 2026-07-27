'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './page.module.css';
import { API_BASE, formatDate } from '@/lib/api';

const stats = [
    { value: '500+', label: 'Students Enrolled', icon: '👨‍🎓' },
    { value: '30+', label: 'Expert Teachers', icon: '👨‍🏫' },
    { value: '15+', label: 'Years of Excellence', icon: '🏆' },
    { value: '10', label: 'Classes (Nursery–10)', icon: '📚' },
];

const features = [
    { icon: '🎓', title: 'Quality Education', desc: 'CBSE/State board curriculum taught by experienced and qualified teachers.' },
    { icon: '🏟️', title: 'Sports & Activities', desc: 'State-of-the-art playground and regular sports meets for holistic development.' },
    { icon: '💻', title: 'Computer Lab', desc: 'Modern computer lab to prepare students for the digital era.' },
    { icon: '📖', title: 'Well-Stocked Library', desc: 'A vast collection of books, journals, and digital resources.' },
    { icon: '🔬', title: 'Science Labs', desc: 'Fully equipped science laboratory for practical learning.' },
    { icon: '🎨', title: 'Arts & Culture', desc: 'Annual cultural programs, art competitions, and creative workshops.' },
];

export default function HomePage() {
    const [notices, setNotices] = useState([]);
    const [events, setEvents] = useState([]);

    useEffect(() => {
        fetch(`${API_BASE}/notices?limit=6`).then(r => r.json()).then(d => d.success && setNotices(d.data)).catch(() => { });
        fetch(`${API_BASE}/events`).then(r => r.json()).then(d => d.success && setEvents(d.data.slice(0, 3))).catch(() => { });
    }, []);

    return (
        <div>
            {/* Notice Ticker */}
            {notices.length > 0 && (
                <div className="ticker-wrap">
                    <div className="ticker-label">📢 NOTICES</div>
                    <div className="ticker-content">
                        {notices.map(n => <span key={n._id}>🔹 {n.title}</span>)}
                    </div>
                </div>
            )}

            {/* Hero Section */}
            <section className={styles.hero} style={{ backgroundImage: 'url(/hero_img.png)' }}>
                <div className={styles.heroBg}></div>
                <div className={styles.heroOverlay}></div>
                <div className="container">
                    <div className={styles.heroContent}>
                        <div className={styles.badge}>🏫 Welcome to B.D.S. Public School</div>
                        <h1 className={styles.heroTitle}>
                            Shaping Tomorrow's<br />
                            <span className={styles.highlight}>Leaders Today</span>
                        </h1>
                        <p className={styles.heroSubtitle}>
                            Providing quality education with values, discipline, and holistic development in the heart of Madarpur, Bihar.
                        </p>
                        <div className={styles.heroBtns}>
                            <Link href="/admissions" className="btn btn-accent btn-lg">Apply for Admission</Link>
                            <Link href="/about" className="btn btn-outline-white btn-lg">Learn More</Link>
                        </div>
                    </div>
                </div>
                <div className={styles.heroWave}>
                    <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg">
                        <path fill="white" d="M0,64L80,58.7C160,53,320,43,480,42.7C640,43,800,53,960,58.7C1120,64,1280,64,1360,64L1440,64L1440,80L0,80Z" />
                    </svg>
                </div>
            </section>

            {/* Stats */}
            <section className={styles.statsSection}>
                <div className="container">
                    <div className={styles.statsGrid}>
                        {stats.map((s, i) => (
                            <div key={i} className={styles.statCard}>
                                <div className={styles.statIcon}>{s.icon}</div>
                                <div className={styles.statValue}>{s.value}</div>
                                <div className={styles.statLabel}>{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Snippet */}
            <section className="section-padding">
                <div className="container">
                    <div className={styles.aboutGrid}>
                        <div className={styles.aboutImage}>
                            <img
                                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&q=80"
                                alt="B.D.S. Public School Building"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xl)' }}
                            />
                            <div className={styles.yearBadge}><strong>15+</strong><br />Years of Excellence</div>
                        </div>
                        <div className={styles.aboutText}>
                            <div className="badge">About Our School</div>
                            <h2>A Legacy of Excellence in Education</h2>
                            <p>B.D.S. Public School, Madarpur has been a beacon of learning in Bihar for over 15 years. We are committed to providing high-quality education combined with strong moral values, producing well-rounded individuals ready for the challenges of tomorrow.</p>
                            <p style={{ marginTop: 16 }}>Our dedicated faculty, modern facilities, and nurturing environment create the perfect ecosystem for intellectual and personal growth from Nursery through Class 10.</p>
                            <div className={styles.principalCard}>
                                <div className={styles.principalAvatar}>👨‍💼</div>
                                <div>
                                    <div className={styles.principalName}>Principal's Message</div>
                                    <p className={styles.principalQuote}>"Education is not just about academics—it's about building character, fostering creativity, and igniting the love for lifelong learning."</p>
                                </div>
                            </div>
                            <Link href="/about" className="btn btn-primary" style={{ marginTop: 28 }}>Read More About Us</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Photo Gallery Strip */}
            <section className={styles.gallerySection}>
                <div className="container">
                    <div className="section-header" style={{ marginBottom: 32 }}>
                        <div className="badge">Our Campus</div>
                        <h2>Life at B.D.S. Public School</h2>
                        <p className="subtitle">A glimpse into our vibrant school life and campus.</p>
                    </div>
                    <div className={styles.galleryHomeGrid}>
                        {[
                            { src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80', alt: 'Students in classroom' },
                            { src: 'https://images.unsplash.com/photo-1562774053-701939374585?w=500&q=80', alt: 'School building exterior' },
                            { src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500&q=80', alt: 'Students studying' },
                            { src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=500&q=80', alt: 'School sports ground' },
                        ].map((img, i) => (
                            <div key={i} className={styles.galleryItem}>
                                <img src={img.src} alt={img.alt} className={styles.galleryZoomImg} />
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: 24 }}>
                        <Link href="/gallery" className="btn btn-outline">View Full Gallery →</Link>
                    </div>
                </div>
            </section>


            {/* Features */}
            <section className={`section-padding ${styles.featuresSection}`}>
                <div className="container">
                    <div className="section-header">
                        <div className="badge">Why Choose Us</div>
                        <h2>World-Class Facilities & Education</h2>
                        <p className="subtitle">We provide a comprehensive educational experience designed to nurture every aspect of student development.</p>
                    </div>
                    <div className="grid-3">
                        {features.map((f, i) => (
                            <div key={i} className={styles.featureCard}>
                                <div className={styles.featureIcon}>{f.icon}</div>
                                <h3>{f.title}</h3>
                                <p>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Notices & Events */}
            <section className="section-padding">
                <div className="container">
                    <div className={styles.noticeEventsGrid}>
                        {/* Notices */}
                        <div>
                            <div className={styles.sectionHead}>
                                <h2>📋 Notice Board</h2>
                                <Link href="/noticeboard" className="btn btn-outline btn-sm">View All</Link>
                            </div>
                            <div className={styles.noticeList}>
                                {notices.length === 0 ? (
                                    <div className={styles.noticePlaceholder}>No notices available.</div>
                                ) : notices.map(n => (
                                    <div key={n._id} className={styles.noticeItem}>
                                        <div>
                                            <span className={`tag ${n.priority === 'Urgent' ? 'tag-red' : n.priority === 'High' ? 'tag-gold' : 'tag-blue'}`}>{n.category}</span>
                                            <h4 className={styles.noticeTitle}>{n.title}</h4>
                                            <p className={styles.noticeDate}>📅 {formatDate(n.createdAt)}</p>
                                        </div>
                                        {n.priority === 'Urgent' && <span className={styles.urgentBadge}>URGENT</span>}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Events */}
                        <div>
                            <div className={styles.sectionHead}>
                                <h2>🗓️ Upcoming Events</h2>
                                <Link href="/events" className="btn btn-outline btn-sm">View All</Link>
                            </div>
                            <div className={styles.eventList}>
                                {events.length === 0 ? (
                                    <div className={styles.noticePlaceholder}>No upcoming events.</div>
                                ) : events.map(ev => (
                                    <div key={ev._id} className={styles.eventItem}>
                                        <div className={styles.eventDate}>
                                            <span className={styles.eventDay}>{new Date(ev.date).getDate()}</span>
                                            <span className={styles.eventMonth}>{new Date(ev.date).toLocaleDateString('en-IN', { month: 'short' })}</span>
                                        </div>
                                        <div>
                                            <h4 className={styles.eventTitle}>{ev.title}</h4>
                                            <p className={styles.eventVenue}>📍 {ev.venue}</p>
                                            <span className={`tag tag-purple`}>{ev.category}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className={styles.ctaSection}>
                <div className="container">
                    <div className={styles.ctaContent}>
                        <h2>Ready to Join Our School Family?</h2>
                        <p>Admissions are open for the academic year 2025–26. Secure your child's bright future today!</p>
                        <div className={styles.ctaBtns}>
                            <Link href="/admissions" className="btn btn-accent btn-lg">Apply Now</Link>
                            <Link href="/contact" className="btn btn-outline-white btn-lg">Contact Us</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
