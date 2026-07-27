'use client';
import { useState, useEffect } from 'react';
import styles from '../admin.module.css';
import { API_BASE, formatDate } from '@/lib/api';
import toast from 'react-hot-toast';

const gradeForPct = (p) => p >= 90 ? 'A+' : p >= 80 ? 'A' : p >= 70 ? 'B+' : p >= 60 ? 'B' : p >= 50 ? 'C' : p >= 40 ? 'D' : 'F';
const EMPTY_FORM = { studentName: '', rollNo: '', class: 'Class 1', section: 'A', examType: 'Annual', academicYear: '2024-25', subjects: [{ subject: '', maxMarks: 100, marksObtained: '' }], remarks: '' };

export default function AdminResultsPage() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(false);
    const [form, setForm] = useState(EMPTY_FORM);
    const [search, setSearch] = useState('');

    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('bds_admin_token')}` };
    const load = async () => { try { const r = await fetch(`${API_BASE}/results/all`, { headers }); const d = await r.json(); if (d.success) setResults(d.data); } catch { } finally { setLoading(false); } };
    useEffect(() => { load(); }, []);

    const addSubject = () => setForm({ ...form, subjects: [...form.subjects, { subject: '', maxMarks: 100, marksObtained: '' }] });
    const updateSubject = (i, field, val) => { const subs = [...form.subjects]; subs[i] = { ...subs[i], [field]: val }; setForm({ ...form, subjects: subs }); };
    const removeSubject = (i) => setForm({ ...form, subjects: form.subjects.filter((_, idx) => idx !== i) });

    const handleSave = async e => {
        e.preventDefault();
        const totalMarks = form.subjects.reduce((a, s) => a + Number(s.maxMarks || 0), 0);
        const obtainedMarks = form.subjects.reduce((a, s) => a + Number(s.marksObtained || 0), 0);
        const percentage = totalMarks > 0 ? (obtainedMarks / totalMarks * 100) : 0;
        const grade = gradeForPct(percentage);
        const subjects = form.subjects.map(s => ({ ...s, grade: gradeForPct(s.maxMarks > 0 ? s.marksObtained / s.maxMarks * 100 : 0) }));
        const payload = { ...form, totalMarks, obtainedMarks, percentage, grade, subjects };
        try {
            const res = await fetch(`${API_BASE}/results`, { method: 'POST', headers, body: JSON.stringify(payload) });
            const data = await res.json();
            if (data.success) { toast.success('Result added!'); setModal(false); load(); } else toast.error(data.message);
        } catch { toast.error('Error saving'); }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete result?')) return;
        await fetch(`${API_BASE}/results/${id}`, { method: 'DELETE', headers });
        toast.success('Deleted'); load();
    };

    const filtered = results.filter(r => !search || r.studentName.toLowerCase().includes(search.toLowerCase()) || r.rollNo.includes(search));

    return (
        <div className={styles.adminPage}>
            <div className={styles.adminHeader}>
                <div><h1 className={styles.adminTitle}>📝 Results</h1><p className={styles.adminSubtitle}>{results.length} results published</p></div>
                <div style={{ display: 'flex', gap: 12 }}>
                    <input className="form-control" style={{ width: 220 }} placeholder="Search name/roll..." value={search} onChange={e => setSearch(e.target.value)} />
                    <button onClick={() => { setForm(EMPTY_FORM); setModal(true); }} className="btn btn-primary">+ Add Result</button>
                </div>
            </div>
            <div className={styles.adminCard}>
                {loading ? <div className="loading-container"><div className="spinner"></div></div> : (
                    <div className="table-wrapper"><table>
                        <thead><tr><th>Roll No</th><th>Student</th><th>Class</th><th>Exam</th><th>Year</th><th>Marks</th><th>%</th><th>Grade</th><th>Actions</th></tr></thead>
                        <tbody>
                            {filtered.map(r => (
                                <tr key={r._id}>
                                    <td><strong>{r.rollNo}</strong></td>
                                    <td>{r.studentName}</td>
                                    <td>{r.class} {r.section}</td>
                                    <td>{r.examType}</td>
                                    <td>{r.academicYear}</td>
                                    <td>{r.obtainedMarks}/{r.totalMarks}</td>
                                    <td><strong>{r.percentage?.toFixed(1)}%</strong></td>
                                    <td><span className={`tag ${r.grade?.[0] === 'A' ? 'tag-green' : r.grade === 'F' ? 'tag-red' : 'tag-gold'}`}>{r.grade}</span></td>
                                    <td><button className={styles.btnDel} onClick={() => handleDelete(r._id)}>Delete</button></td>
                                </tr>
                            ))}
                            {filtered.length === 0 && <tr><td colSpan={9} style={{ textAlign: 'center', padding: '32px', color: 'var(--gray-400)' }}>No results yet.</td></tr>}
                        </tbody>
                    </table></div>
                )}
            </div>
            {modal && (
                <div className={styles.modal} onClick={() => setModal(false)}>
                    <div className={styles.modalBox} onClick={e => e.stopPropagation()} style={{ maxWidth: 680 }}>
                        <h3 className={styles.modalTitle}>Add Student Result</h3>
                        <form onSubmit={handleSave}>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Student Name *</label><input className="form-control" value={form.studentName} onChange={e => setForm({ ...form, studentName: e.target.value })} required /></div>
                                <div className="form-group"><label>Roll Number *</label><input className="form-control" value={form.rollNo} onChange={e => setForm({ ...form, rollNo: e.target.value })} required /></div>
                            </div>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Class *</label>
                                    <select className="form-control" value={form.class} onChange={e => setForm({ ...form, class: e.target.value })}>
                                        {['Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'].map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="form-group"><label>Section</label>
                                    <select className="form-control" value={form.section} onChange={e => setForm({ ...form, section: e.target.value })}>
                                        {['A', 'B', 'C', 'D'].map(s => <option key={s}>{s}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className={styles.formRow}>
                                <div className="form-group"><label>Exam Type *</label>
                                    <select className="form-control" value={form.examType} onChange={e => setForm({ ...form, examType: e.target.value })}>
                                        {['Half Yearly', 'Annual', 'Unit Test 1', 'Unit Test 2', 'Pre-Board'].map(e => <option key={e}>{e}</option>)}
                                    </select>
                                </div>
                                <div className="form-group"><label>Academic Year *</label>
                                    <select className="form-control" value={form.academicYear} onChange={e => setForm({ ...form, academicYear: e.target.value })}>
                                        {['2024-25', '2023-24', '2022-23'].map(y => <option key={y}>{y}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius)', padding: 16, marginBottom: 16 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                                    <label style={{ fontWeight: 700, color: 'var(--primary)' }}>Subjects</label>
                                    <button type="button" onClick={addSubject} className="btn btn-outline btn-sm">+ Add Subject</button>
                                </div>
                                {form.subjects.map((s, i) => (
                                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: 8, marginBottom: 8, alignItems: 'end' }}>
                                        <div className="form-group" style={{ margin: 0 }}><input className="form-control" value={s.subject} onChange={e => updateSubject(i, 'subject', e.target.value)} placeholder="Subject name" required /></div>
                                        <div className="form-group" style={{ margin: 0 }}><input className="form-control" type="number" value={s.maxMarks} onChange={e => updateSubject(i, 'maxMarks', e.target.value)} placeholder="Max" /></div>
                                        <div className="form-group" style={{ margin: 0 }}><input className="form-control" type="number" value={s.marksObtained} onChange={e => updateSubject(i, 'marksObtained', e.target.value)} placeholder="Marks" required /></div>
                                        {form.subjects.length > 1 && <button type="button" onClick={() => removeSubject(i)} style={{ padding: '8px', background: 'none', border: 'none', color: 'var(--error)', cursor: 'pointer', fontSize: 18 }}>✕</button>}
                                    </div>
                                ))}
                            </div>
                            <div className="form-group"><label>Remarks</label><input className="form-control" value={form.remarks} onChange={e => setForm({ ...form, remarks: e.target.value })} placeholder="e.g. Very good performance" /></div>
                            <div style={{ display: 'flex', gap: 12 }}>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>💾 Save Result</button>
                                <button type="button" className="btn btn-outline" onClick={() => setModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
