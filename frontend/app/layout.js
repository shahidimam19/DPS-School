import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Toaster } from 'react-hot-toast';

export const metadata = {
    title: 'B.D.S. Public School | Madarpur, Bihar',
    description: 'B.D.S. Public School, Madarpur, Bihar - Providing quality education and holistic development for students from Nursery to Class 10.',
    keywords: 'BDS Public School, Madarpur, Bihar, school, education, admissions, results'
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
            </head>
            <body>
                <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
