require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Notice = require('./models/Notice');
const Event = require('./models/Event');
const Teacher = require('./models/Teacher');

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected for seeding...');

        // Admin user
        const existing = await User.findOne({ username: 'admin' });
        if (!existing) {
            await User.create({ username: 'admin', password: 'admin123', role: 'admin' });
            console.log('✅ Admin user created: admin / admin123');
        } else {
            console.log('ℹ️  Admin user already exists');
        }

        // Sample Notices
        const noticeCount = await Notice.countDocuments();
        if (noticeCount === 0) {
            await Notice.insertMany([
                { title: 'Annual Sports Day', content: 'Annual Sports Day will be held on 15th March 2025. All students must participate.', category: 'Event', priority: 'High' },
                { title: 'Half Yearly Exam Schedule', content: 'Half Yearly Examinations will commence from 20th September 2024. Timetable will be shared soon.', category: 'Exam', priority: 'Urgent' },
                { title: 'School Closed for Diwali', content: 'School will remain closed from 28th October to 3rd November 2024 on account of Diwali vacation.', category: 'Holiday', priority: 'Normal' },
                { title: 'Parent-Teacher Meeting', content: 'PTM is scheduled for 5th December 2024. All parents are requested to attend.', category: 'General', priority: 'High' },
                { title: 'Admission Open 2025-26', content: 'Admissions are now open for the academic year 2025-26 for classes Nursery to Class 10.', category: 'Admission', priority: 'Urgent' },
            ]);
            console.log('✅ Sample notices created');
        }

        // Sample Events
        const eventCount = await Event.countDocuments();
        if (eventCount === 0) {
            await Event.insertMany([
                { title: 'Annual Sports Day', description: 'Grand annual sports event featuring track events, team games, and prize distribution.', date: new Date('2025-03-15'), category: 'Sports', venue: 'School Ground' },
                { title: 'Republic Day Celebration', description: 'Patriotic programs, flag hoisting and cultural performances by students.', date: new Date('2025-01-26'), category: 'Cultural', venue: 'School Auditorium' },
                { title: 'Science Exhibition', description: 'Students showcase their science projects and experiments.', date: new Date('2025-02-10'), category: 'Academic', venue: 'Science Block' },
                { title: 'Annual Cultural Program', description: 'Annual day with dance, drama, music performances by students of all classes.', date: new Date('2025-04-05'), category: 'Cultural', venue: 'School Auditorium' },
            ]);
            console.log('✅ Sample events created');
        }

        // Sample Teachers
        const teacherCount = await Teacher.countDocuments();
        if (teacherCount === 0) {
            await Teacher.insertMany([
                { name: 'Dr. Ramesh Kumar Singh', designation: 'Principal', subject: 'School Administration', qualification: 'Ph.D. in Education', experience: '25 years', bio: 'Dedicated educator with 25 years of experience in school leadership.' },
                { name: 'Mrs. Sunita Devi', designation: 'Senior Teacher', subject: 'Mathematics', qualification: 'M.Sc. Mathematics, B.Ed.', experience: '15 years' },
                { name: 'Mr. Arun Kumar Yadav', designation: 'Teacher', subject: 'Science', qualification: 'M.Sc. Physics, B.Ed.', experience: '10 years' },
                { name: 'Mrs. Priya Sharma', designation: 'Teacher', subject: 'English', qualification: 'M.A. English, B.Ed.', experience: '8 years' },
                { name: 'Mr. Vijay Kumar', designation: 'Teacher', subject: 'Hindi & Social Science', qualification: 'M.A. Hindi, B.Ed.', experience: '12 years' },
                { name: 'Mrs. Anita Verma', designation: 'Teacher', subject: 'Computer Science', qualification: 'MCA, B.Ed.', experience: '6 years' },
            ]);
            console.log('✅ Sample teachers created');
        }

        console.log('\n🎉 Seeding complete!');
        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seed();
