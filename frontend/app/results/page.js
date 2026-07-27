'use client';
import { useState } from 'react';
import styles from './page.module.css';
import { API_BASE, formatDate } from '@/lib/api';
import toast from 'react-hot-toast';

export default function ResultsPage() {
    const [form, setForm] = useState({ rollNo: '', class: '', academicYear: '', examType: '' });
    const [results, setResults] = useState([]);
    const [searched, setSearched] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSearch = async e => {
        e.preventDefault();
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (form.rollNo) params.append('rollNo', form.rollNo);
            if (form.class) params.append('class', form.class);
            if (form.academicYear) params.append('academicYear', form.academicYear);
            if (form.examType) params.append('examType', form.examType);
            const res = await fetch(`${API_BASE}/results?${params}`);
            const data = await res.json();
            if (data.success) { setResults(data.data); setSearched(true); }
            else toast.error('Search failed. Try again.');
        } catch { toast.error('Network error.'); }
        finally { setLoading(false); }
    };

    const getGradeColor = (g) => ({ A: 'tag-green', B: 'tag-blue', C: 'tag-gold', D: 'tag-red', F: 'tag-red' }[g?.[0]] || 'tag-blue');

    const classes = ['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
    const exams = ['Half Yearly', 'Annual', 'Unit Test 1', 'Unit Test 2', 'Pre-Board'];
    const years = ['2024-25', '2023-24', '2022-23', '2021-22'];

    return (
        <div>
            <div className="page-hero">
                <h1>Student Results</h1>
                <p>Check your exam results by entering your Roll Number or Class</p>
                <div className="breadcrumb"><a href="/">Home</a> &rsaquo; Results</div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div className={styles.searchBox}>
                        <div className="badge">Result Lookup</div>
                        <h2>Find Your Results</h2>
                        <p>Enter any combination of details to search for your results.</p>
                        <form onSubmit={handleSearch} className={styles.searchForm}>
                            <div className={styles.searchInputs}>
                                <div className="form-group">
                                    <label>Roll Number</label>
                                    <input className="form-control" value={form.rollNo} onChange={e => setForm({ ...form, rollNo: e.target.value })} placeholder="e.g. 2024001" />
                                </div>
                                <div className="form-group">
                                    <label>Class</label>
                                    <select className="form-control" value={form.class} onChange={e => setForm({ ...form, class: e.target.value })}>
                                        <option value="">All Classes</option>
                                        {classes.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Academic Year</label>
                                    <select className="form-control" value={form.academicYear} onChange={e => setForm({ ...form, academicYear: e.target.value })}>
                                        <option value="">All Years</option>
                                        {years.map(y => <option key={y} value={y}>{y}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Exam Type</label>
                                    <select className="form-control" value={form.examType} onChange={e => setForm({ ...form, examType: e.target.value })}>
                                        <option value="">All Exams</option>
                                        {exams.map(e => <option key={e} value={e}>{e}</option>)}
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={loading} style={{ padding: '14px 36px', fontSize: 16 }}>
                                {loading ? '🔍 Searching...' : '🔍 Search Results'}
                            </button>
                        </form>
                    </div>

                    {searched && (
                        <div className={styles.resultsArea}>
                            {results.length === 0 ? (
                                <div className="empty-state"><div className="icon">📋</div><p>No results found. Please check your details and try again.</p></div>
                            ) : results.map(r => (
                                <div key={r._id} className={styles.resultCard}>
                                    <div className={styles.resultHeader}>
                                        <div>
                                            <h3 className={styles.studentName}>{r.studentName}</h3>
                                            <div className={styles.resultMeta}>
                                                <span>Roll: <strong>{r.rollNo}</strong></span>
                                                <span>Class: <strong>{r.class} {r.section}</strong></span>
                                                <span><strong>{r.examType}</strong></span>
                                                <span>Year: <strong>{r.academicYear}</strong></span>
                                            </div>
                                        </div>
                                        <div className={styles.overallResult}>
                                            <div className={`tag ${getGradeColor(r.grade)}`} style={{ fontSize: 24, padding: '8px 20px' }}>{r.grade}</div>
                                            <div className={styles.percentage}>{r.percentage?.toFixed(1)}%</div>
                                            <div className={styles.marks}>{r.obtainedMarks}/{r.totalMarks}</div>
                                        </div>
                                    </div>
                                    {r.subjects?.length > 0 && (
                                        <div className="table-wrapper" style={{ marginTop: 20 }}>
                                            <table>
                                                <thead>
                                                    <tr><th>Subject</th><th>Max Marks</th><th>Obtained</th><th>Grade</th></tr>
                                                </thead>
                                                <tbody>
                                                    {r.subjects.map((s, i) => (
                                                        <tr key={i}>
                                                            <td>{s.subject}</td>
                                                            <td>{s.maxMarks}</td>
                                                            <td><strong>{s.marksObtained}</strong></td>
                                                            <td><span className={`tag ${getGradeColor(s.grade)}`}>{s.grade}</span></td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                    {r.remarks && <div className={styles.remarks}>📝 {r.remarks}</div>}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
