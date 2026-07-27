'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';
import { API_BASE, formatDate } from '@/lib/api';

const CATS = ['All', 'Campus', 'Events', 'Sports', 'Cultural', 'Academic', 'Other'];

export default function GalleryPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [active, setActive] = useState('All');
    const [lightbox, setLightbox] = useState(null);

    useEffect(() => {
        const url = active === 'All' ? `${API_BASE}/gallery` : `${API_BASE}/gallery?category=${active}`;
        fetch(url).then(r => r.json()).then(d => d.success && setItems(d.data)).catch(() => { }).finally(() => setLoading(false));
    }, [active]);

    return (
        <div>
            <div className="page-hero">
                <h1>Photo Gallery</h1>
                <p>Glimpses of life at B.D.S. Public School — events, activities, and everyday moments</p>
                <div className="breadcrumb"><a href="/">Home</a> &rsaquo; Gallery</div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div className={styles.filterBar}>
                        {CATS.map(c => (
                            <button key={c} onClick={() => { setActive(c); setLoading(true); }} className={`${styles.filterBtn} ${active === c ? styles.filterBtnActive : ''}`}>{c}</button>
                        ))}
                    </div>

                    {loading ? <div className="loading-container"><div className="spinner"></div></div> :
                        items.length === 0 ? (
                            <div className="empty-state"><div className="icon">🖼️</div><p>No gallery photos available yet. Check back soon!</p></div>
                        ) : (
                            <div className={styles.galleryGrid}>
                                {items.map((item, i) => (
                                    <div key={item._id} className={styles.galleryItem} onClick={() => setLightbox(item)} style={{ animationDelay: `${i * 0.05}s` }}>
                                        <img src={item.imageUrl.startsWith('/') ? `${process.env.NEXT_PUBLIC_API_URL}${item.imageUrl}` : item.imageUrl} alt={item.title} className={styles.galleryImg} />
                                        <div className={styles.overlay}>
                                            <h4>{item.title}</h4>
                                            <span className="tag tag-gold">{item.category}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                </div>
            </section>

            {/* Lightbox */}
            {lightbox && (
                <div className={styles.lightbox} onClick={() => setLightbox(null)}>
                    <button className={styles.lightboxClose} onClick={() => setLightbox(null)}>✕</button>
                    <div className={styles.lightboxContent} onClick={e => e.stopPropagation()}>
                        <img src={lightbox.imageUrl.startsWith('/') ? `${process.env.NEXT_PUBLIC_API_URL}${lightbox.imageUrl}` : lightbox.imageUrl} alt={lightbox.title} />
                        <div className={styles.lightboxInfo}>
                            <h3>{lightbox.title}</h3>
                            {lightbox.description && <p>{lightbox.description}</p>}
                            <span className="tag tag-blue">{lightbox.category}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
