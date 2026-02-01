import { Outlet } from 'react-router';
import Navbar from '../components/Navbar';

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-base-100 font-sans text-base-content">
            <Navbar />
            <main className="flex-grow container mx-auto p-4">
                <Outlet />
            </main>
            <footer className="footer footer-center p-4 bg-base-300 text-base-content">
                <aside>
                    <p>ลิขสิทธิ์ © 2024 - สงวนลิขสิทธิ์โดย CleanPro Service</p>
                </aside>
            </footer>
        </div>
    );
};

export default MainLayout;
