import styles from './page.module.css';
export const metadata = { title: 'Academics | B.D.S. Public School' };

const curriculum = [
    { class: 'Nursery – UKG', subjects: ['English', 'Hindi', 'Mathematics', 'EVS', 'Art & Craft', 'Drawing', 'Music & Dance'], desc: 'Play-based learning to develop curiosity, motor skills, and basic literacy.' },
    { class: 'Class 1 – 5', subjects: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Studies', 'Computer', 'Art', 'Physical Education'], desc: 'Foundation building with a focus on reading, writing, critical thinking, and conceptual understanding.' },
    { class: 'Class 6 – 8', subjects: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Science', 'Computer', 'Sanskrit', 'Physical Education'], desc: 'Middle school curriculum with deeper exploration of all subjects and project-based learning.' },
    { class: 'Class 9 – 10', subjects: ['English', 'Hindi', 'Mathematics', 'Science (Physics, Chemistry, Biology)', 'Social Science', 'Computer Applications'], desc: 'Board exam preparation with comprehensive coverage of all subjects, model tests, and expert guidance.' },
];

export default function AcademicsPage() {
    return (
        <div>
            <div className="page-hero">
                <h1>Academics</h1>
                <p>A rigorous, well-rounded curriculum designed to inspire learning and build future-ready students</p>
                <div className="breadcrumb"><a href="/">Home</a> &rsaquo; Academics</div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div className="section-header">
                        <div className="badge">Our Curriculum</div>
                        <h2>Class-wise Curriculum Overview</h2>
                        <p className="subtitle">We follow a comprehensive curriculum that balances academic rigor with holistic development.</p>
                    </div>
                    <div className={styles.curriculumList}>
                        {curriculum.map((c, i) => (
                            <div key={i} className={styles.curriculumCard}>
                                <div className={styles.classLabel}>
                                    <span>{c.class}</span>
                                </div>
                                <div className={styles.curriculumInfo}>
                                    <p className={styles.desc}>{c.desc}</p>
                                    <div className={styles.subjects}>
                                        {c.subjects.map((s, j) => <span key={j} className={styles.subjectTag}>{s}</span>)}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`section-padding ${styles.examSection}`}>
                <div className="container">
                    <div className="section-header">
                        <div className="badge">Assessment</div>
                        <h2>Examination Pattern</h2>
                        <p className="subtitle">Our assessment system is designed to evaluate student progress throughout the year.</p>
                    </div>
                    <div className="grid-4">
                        {[
                            { icon: '📝', name: 'Unit Test 1', when: 'July', marks: '20 marks per subject' },
                            { icon: '📝', name: 'Unit Test 2', when: 'October', marks: '20 marks per subject' },
                            { icon: '📋', name: 'Half Yearly Exam', when: 'September', marks: '80 marks per subject' },
                            { icon: '🏆', name: 'Annual Exam', when: 'March', marks: '100 marks per subject' },
                        ].map((e, i) => (
                            <div key={i} className={styles.examCard}>
                                <div className={styles.examIcon}>{e.icon}</div>
                                <h4>{e.name}</h4>
                                <div className={styles.examWhen}>{e.when}</div>
                                <p>{e.marks}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div className="section-header">
                        <div className="badge">Beyond Classroom</div>
                        <h2>Co-Curricular Activities</h2>
                    </div>
                    <div className="grid-3">
                        {[
                            { icon: '⚽', title: 'Sports & Athletics', desc: 'Cricket, Football, Kabaddi, Athletics, Badminton, and more.' },
                            { icon: '🎭', title: 'Cultural Programs', desc: 'Annual Day, Republic Day, Independence Day celebrations, drama, and dance.' },
                            { icon: '🔬', title: 'Science Exhibitions', desc: 'Annual science fair encouraging innovation, experimentation, and creativity.' },
                            { icon: '🎨', title: 'Art & Craft', desc: 'Painting, clay modeling, origami, and creative expression programs.' },
                            { icon: '📖', title: 'Debate & Quiz', desc: 'Inter-school competitions, quiz bowls, and elocution contests.' },
                            { icon: '🌱', title: 'Environment Club', desc: 'Tree plantation, cleanliness drives, and environmental awareness activities.' },
                        ].map((a, i) => (
                            <div key={i} className={styles.activityCard}>
                                <div className={styles.actIcon}>{a.icon}</div>
                                <h4>{a.title}</h4>
                                <p>{a.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
