'use client';
import { useState, useEffect } from 'react';
import styles from './page.module.css';
import { API_BASE } from '@/lib/api';
import toast from 'react-hot-toast';

export default function AdmissionsPage() {
    const [form, setForm] = useState({
        studentName: '', dateOfBirth: '', applyingForClass: '', guardianName: '',
        guardianPhone: '', guardianEmail: '', address: '', previousSchool: '', message: ''
    });
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/admissions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await res.json();
            if (data.success) { setSubmitted(true); toast.success('Application submitted successfully!'); }
            else toast.error(data.message || 'Submission failed');
        } catch { toast.error('Network error. Please try again.'); }
        finally { setLoading(false); }
    };

    const steps = [
        { num: '01', title: 'Eligibility Check', desc: 'Check the class-wise age criteria and required documents for admission.' },
        { num: '02', title: 'Fill Enquiry Form', desc: 'Complete the online admission enquiry form with accurate details.' },
        { num: '03', title: 'School Contact', desc: 'Our admissions team will contact you within 2 working days.' },
        { num: '04', title: 'Document Submission', desc: 'Submit required documents: Birth Certificate, Previous Marksheet, Photos.' },
        { num: '05', title: 'Admission Test', desc: 'Appear for a simple entrance assessment (Class 3 and above).' },
        { num: '06', title: 'Fee Payment', desc: 'Complete the fee payment and collect your admission confirmation letter.' },
    ];

    const classes = ['Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];

    return (
        <div>
            <div className="page-hero">
                <h1>Admissions 2025–26</h1>
                <p>Enroll your child today and invest in their bright future</p>
                <div className="breadcrumb"><a href="/">Home</a> &rsaquo; Admissions</div>
            </div>

            {/* Notice Banner */}
            <div className={styles.noticeBanner}>
                <div className="container">
                    <p>🎉 <strong>Admissions Open!</strong> For academic year 2025–26. Classes Nursery to Class 10. Limited seats available — apply early!</p>
                </div>
            </div>

            {/* Admission Process */}
            <section className="section-padding">
                <div className="container">
                    <div className="section-header">
                        <div className="badge">How to Apply</div>
                        <h2>Admission Process</h2>
                        <p className="subtitle">Simple, transparent steps to join the B.D.S. Public School family</p>
                    </div>
                    <div className={styles.stepsGrid}>
                        {steps.map((s, i) => (
                            <div key={i} className={styles.stepCard}>
                                <div className={styles.stepNum}>{s.num}</div>
                                <h4>{s.title}</h4>
                                <p>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Application Form */}
            <section className={`section-padding ${styles.formSection}`}>
                <div className="container">
                    <div className={styles.formWrapper}>
                        <div className={styles.formInfo}>
                            <div className="badge">Apply Now</div>
                            <h2>Admission Enquiry Form</h2>
                            <p>Fill out the form and our team will get back to you within 2 working days with further instructions.</p>
                            <div className={styles.infoPoints}>
                                {['Age Group: 3+ years (Nursery) to 15 years (Class 10)', 'Documents: Birth Certificate, Previous Marksheet, 4 Passport Photos', 'School Timing: Mon–Sat, 8:00 AM – 3:30 PM', 'Fee Structure available on request'].map((p, i) => (
                                    <div key={i} className={styles.infoPoint}><span>✅</span><span>{p}</span></div>
                                ))}
                            </div>
                        </div>
                        <div className={styles.formCard}>
                            {submitted ? (
                                <div className={styles.successMsg}>
                                    <div className={styles.successIcon}>🎉</div>
                                    <h3>Application Submitted!</h3>
                                    <p>Thank you! Our admissions team will contact you at <strong>{form.guardianPhone}</strong> within 2 working days.</p>
                                    <button onClick={() => { setSubmitted(false); setForm({ studentName: '', dateOfBirth: '', applyingForClass: '', guardianName: '', guardianPhone: '', guardianEmail: '', address: '', previousSchool: '', message: '' }); }} className="btn btn-primary" style={{ marginTop: 20 }}>Submit Another</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <h3 className={styles.formTitle}>Student Information</h3>
                                    <div className="grid-2">
                                        <div className="form-group">
                                            <label>Student Name *</label>
                                            <input className="form-control" name="studentName" value={form.studentName} onChange={handleChange} placeholder="Full name" required />
                                        </div>
                                        <div className="form-group">
                                            <label>Date of Birth *</label>
                                            <input className="form-control" type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} required />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Applying for Class *</label>
                                        <select className="form-control" name="applyingForClass" value={form.applyingForClass} onChange={handleChange} required>
                                            <option value="">Select Class</option>
                                            {classes.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <h3 className={styles.formTitle} style={{ marginTop: 24 }}>Guardian Information</h3>
                                    <div className="grid-2">
                                        <div className="form-group">
                                            <label>Guardian Name *</label>
                                            <input className="form-control" name="guardianName" value={form.guardianName} onChange={handleChange} placeholder="Father/Mother name" required />
                                        </div>
                                        <div className="form-group">
                                            <label>Phone Number *</label>
                                            <input className="form-control" type="tel" name="guardianPhone" value={form.guardianPhone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label>Email Address</label>
                                        <input className="form-control" type="email" name="guardianEmail" value={form.guardianEmail} onChange={handleChange} placeholder="your@email.com" />
                                    </div>
                                    <div className="form-group">
                                        <label>Home Address *</label>
                                        <textarea className="form-control" name="address" value={form.address} onChange={handleChange} placeholder="Complete address" rows={3} required />
                                    </div>
                                    <div className="form-group">
                                        <label>Previous School (if any)</label>
                                        <input className="form-control" name="previousSchool" value={form.previousSchool} onChange={handleChange} placeholder="Name of previous school" />
                                    </div>
                                    <div className="form-group">
                                        <label>Additional Message</label>
                                        <textarea className="form-control" name="message" value={form.message} onChange={handleChange} placeholder="Any specific requirements or questions" rows={3} />
                                    </div>
                                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center', fontSize: 16, padding: '14px' }}>
                                        {loading ? '⏳ Submitting...' : '📩 Submit Application'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
