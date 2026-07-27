import styles from './page.module.css';

export const metadata = { title: 'About Us | B.D.S. Public School' };

const milestones = [
    { year: '2008', event: 'School founded with 50 students and a vision for quality education' },
    { year: '2012', event: 'Expanded to Class 8, new science lab and library opened' },
    { year: '2015', event: 'Achieved 100% pass rate in State Board examinations' },
    { year: '2018', event: 'Computer lab established, digital learning curriculum introduced' },
    { year: '2020', event: 'Expanded facilities with new classrooms and sports ground' },
    { year: '2024', event: 'Serving 500+ students with 30+ experienced teachers' },
];

export default function AboutPage() {
    return (
        <div>
            <div className="page-hero">
                <h1>About Our School</h1>
                <p>Building futures through quality education, values, and holistic development</p>
                <div className="breadcrumb"><a href="/">Home</a> &rsaquo; About</div>
            </div>

            {/* Mission Vision */}
            <section className="section-padding">
                <div className="container">
                    <div className={styles.mvGrid}>
                        <div className={styles.mvCard} style={{ borderTop: '4px solid var(--primary)' }}>
                            <div className={styles.mvIcon}>🎯</div>
                            <h3>Our Mission</h3>
                            <p>To provide affordable, high-quality education that empowers every child to reach their fullest potential through academic excellence, moral values, and life skills.</p>
                        </div>
                        <div className={styles.mvCard} style={{ borderTop: '4px solid var(--accent)' }}>
                            <div className={styles.mvIcon}>🔭</div>
                            <h3>Our Vision</h3>
                            <p>To be the most respected school in Bihar, known for producing well-rounded, confident, and responsible citizens who contribute positively to society.</p>
                        </div>
                        <div className={styles.mvCard} style={{ borderTop: '4px solid var(--success)' }}>
                            <div className={styles.mvIcon}>💎</div>
                            <h3>Our Values</h3>
                            <p>Integrity, Excellence, Respect, Discipline, Creativity — these core values guide everything we do at B.D.S. Public School.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Principal's Message */}
            <section className={`section-padding ${styles.principalSection}`}>
                <div className="container">
                    <div className={styles.principalGrid}>
                        <div className={styles.principalPhoto}>
                            <img
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80"
                                alt="Dr. Ramesh Kumar Singh - Principal"
                                className={styles.zoomImg}
                                style={{ width: '100%', height: 380, objectFit: 'cover', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-xl)' }}
                            />
                            <div className={styles.photoCaption}>
                                <strong>Dr. Ramesh Kumar Singh</strong>
                                <span>Principal, B.D.S. Public School</span>
                            </div>
                        </div>
                        <div className={styles.principalMsg}>
                            <div className="badge">Principal's Message</div>
                            <h2>A Message From Our Principal</h2>
                            <p>Dear Students, Parents, and Well-wishers,</p>
                            <p>It gives me immense pleasure to welcome you to B.D.S. Public School's official website. Our school has been a center of learning and growth for over 15 years, and we continue to strive for excellence in all that we do.</p>
                            <p>We believe that education goes beyond textbooks and examinations. Our goal is to help each student discover their unique potential and provide them with the tools they need to succeed in life — academically, socially, and morally.</p>
                            <p>At B.D.S. Public School, we create an environment where curiosity is encouraged, character is built, and every child feels valued. I invite you to explore our school and see the wonderful things happening here every day.</p>
                            <div className={styles.signatureBlock}>
                                <strong>Dr. Ramesh Kumar Singh</strong>
                                <span>M.A., B.Ed., Ph.D. in Education | Principal</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* History / Timeline */}
            <section className="section-padding">
                <div className="container">
                    <div className="section-header">
                        <div className="badge">Our Journey</div>
                        <h2>School Milestones</h2>
                        <p className="subtitle">A proud history of growth, achievement, and dedication to excellence.</p>
                    </div>
                    <div className={styles.timeline}>
                        {milestones.map((m, i) => (
                            <div key={i} className={`${styles.timelineItem} ${i % 2 === 0 ? styles.left : styles.right}`}>
                                <div className={styles.timelineContent}>
                                    <div className={styles.timelineYear}>{m.year}</div>
                                    <p>{m.event}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* School Infrastructure */}
            <section className={`section-padding ${styles.infraSection}`}>
                <div className="container">
                    <div className="section-header">
                        <div className="badge">Our Facilities</div>
                        <h2>World-Class Infrastructure</h2>
                    </div>
                    <div className="grid-4">
                        {[
                            { icon: '🏫', label: 'Spacious Classrooms', img: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=80' },
                            { icon: '🔬', label: 'Science Laboratory', img: 'https://images.unsplash.com/photo-1532094349884-543559244f7a?w=400&q=80' },
                            { icon: '💻', label: 'Computer Lab', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80' },
                            { icon: '📚', label: 'Library', img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80' },
                            { icon: '⚽', label: 'Sports Ground', img: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&q=80' },
                            { icon: '🎨', label: 'Art & Craft Room', img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80' },
                            { icon: '🎭', label: 'School Auditorium', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
                            { icon: '🚌', label: 'School Transport', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
                        ].map((item, i) => (
                            <div key={i} className={styles.infraCard} style={{ padding: 0, overflow: 'hidden', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)' }}>
                                <div className={styles.infraImageContainer}>
                                    <img src={item.img} alt={item.label} className={styles.infraZoomImg} />
                                </div>
                                <div style={{ padding: '12px', textAlign: 'center', fontWeight: 600, fontSize: 14 }}>
                                    {item.icon} {item.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
