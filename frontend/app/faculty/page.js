'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';
import { API_BASE } from '@/lib/api';

export default function FacultyPage() {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE}/teachers`).then(r => r.json()).then(d => { if (d.success) setTeachers(d.data); }).catch(() => { }).finally(() => setLoading(false));
    }, []);

    return (
        <div>
            <div className="page-hero">
                <h1>Our Faculty</h1>
                <p>Meet our dedicated team of experienced and passionate educators</p>
                <div className="breadcrumb"><a href="/">Home</a> &rsaquo; Faculty</div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div className="section-header">
                        <div className="badge">Our Team</div>
                        <h2>Meet Our Dedicated Teachers</h2>
                        <p className="subtitle">Our experienced faculty brings passion, expertise, and dedication to every classroom.</p>
                    </div>

                    {loading ? <div className="loading-container"><div className="spinner"></div></div> :
                        teachers.length === 0 ? (
                            <div className="empty-state"><div className="icon">👨‍🏫</div><p>Faculty information will be added soon.</p></div>
                        ) : (
                            <div className={styles.teacherGrid}>
                                {teachers.map(t => (
                                    <div key={t._id} className={styles.teacherCard}>
                                        <div className={styles.cardTop}>
                                            <div className={styles.avatar}>
                                                {t.photo ? <img src={`${process.env.NEXT_PUBLIC_API_URL}${t.photo}`} alt={t.name} className={styles.avatarImg} /> : <span className={styles.avatarEmoji}>{t.designation === 'Principal' ? '👨‍💼' : '👩‍🏫'}</span>}
                                            </div>
                                        </div>
                                        <div className={styles.cardBody}>
                                            <h3 className={styles.name}>{t.name}</h3>
                                            <p className={styles.designation}>{t.designation}</p>
                                            <div className={styles.subjectBadge}>{t.subject}</div>
                                            <div className={styles.details}>
                                                <div className={styles.detailItem}><span>🎓</span><span>{t.qualification}</span></div>
                                                {t.experience && <div className={styles.detailItem}><span>⏱️</span><span>{t.experience} experience</span></div>}
                                            </div>
                                            {t.bio && <p className={styles.bio}>{t.bio}</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                </div>
            </section>

            <section className={`section-padding`} style={{ background: 'var(--gray-50)' }}>
                <div className="container"><div className="section-header" style={{ marginBottom: 0 }}>
                    <div className="badge">Join Our Team</div>
                    <h2>We're Hiring!</h2>
                    <p className="subtitle">Interested in teaching at B.D.S. Public School? We're always looking for passionate educators.</p>
                    <a href="/contact" className="btn btn-primary" style={{ marginTop: 24 }}>Get In Touch</a>
                </div></div>
            </section>
        </div>
    );
}
