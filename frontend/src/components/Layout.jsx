import Sidebar from './Sidebar.jsx';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen bg-gray-100 flex">
            <Sidebar />
            <div className="flex flex-col flex-1 md:ml-14">
                <Navbar />
                <main className="flex-1 pt-14 p-4 md:p-8 overflow-y-auto h-screen">
                    {children}
                </main>
                <Footer />
            </div>
        </div>
    );
}
