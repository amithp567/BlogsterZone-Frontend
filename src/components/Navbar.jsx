import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    Menu, UserCircle, LogOut, Home,
    PenLine, BookOpen, User, LogIn, UserPlus, X
} from 'lucide-react';
import { toast } from 'react-toastify';
import { logoutUser } from '../api/auth';

const Navbar = ({ onMenuClick }) => {
    const navigate = useNavigate();

    const username = localStorage.getItem('username') || 'User';
    const profileImage = sessionStorage.getItem('profile_image');
    const isLoggedIn = !!localStorage.getItem('access');

    const [loading, setLoading] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const guestItems = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Login', path: '/login', icon: LogIn },
        { name: 'Register', path: '/register', icon: UserPlus },
    ];

    const authItems = [
        { name: 'Home', path: '/', icon: Home },
        { name: 'Write Blog', path: '/blogs/create', icon: PenLine },
        { name: 'My Blogs', path: '/blogs/my', icon: BookOpen },
        { name: 'Profile', path: '/profile', icon: User },
    ];

    const handleLogout = async () => {
        try {
            setLoading(true);

            await logoutUser({
                refresh: localStorage.getItem('refresh')
            });

            localStorage.removeItem('access');
            localStorage.removeItem('refresh');
            localStorage.removeItem('username');
            sessionStorage.removeItem('profile_image');

            toast.success('Logged out successfully');
            setMenuOpen(false);
            navigate('/');

        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Logout failed'
            );
        } finally {
            setLoading(false);
        }
    };

    const navItems = isLoggedIn ? authItems : guestItems;

    return (
        <nav className="h-16 bg-white border-b border-gray-200 px-4 md:px-6 flex items-center justify-between relative z-50">

            <div className="flex items-center gap-4">
                <button
                    onClick={() => {
                        setMenuOpen(!menuOpen);
                        onMenuClick?.();
                    }}
                    className="p-2 rounded-lg hover:bg-gray-100 transition"
                    aria-label="Toggle menu"
                >
                    {menuOpen ? (
                        <X size={23} className="text-gray-700" />
                    ) : (
                        <Menu size={23} className="text-gray-700" />
                    )}
                </button>

                <Link to="/" className="text-xl font-bold text-gray-800">
                    Blogster<span className="text-blue-600">Zone</span>
                </Link>
            </div>

            {isLoggedIn && (
                <div className="flex items-center gap-3">
                    {profileImage ? (
                        <img
                            src={profileImage}
                            alt="Profile"
                            className="w-9 h-9 rounded-full object-cover border border-gray-200"
                        />
                    ) : (
                        <UserCircle size={36} className="text-gray-400" />
                    )}

                    <span className="text-sm font-medium text-gray-700 hidden sm:block">
                        {username}
                    </span>
                </div>
            )}

            {menuOpen && (
                <>
                    <div
                        className="fixed inset-0 top-16 bg-black/10 -z-10"
                        onClick={() => setMenuOpen(false)}
                    />

                    <div className="absolute top-full  w-60 bg-white  border border-gray-200 shadow-lg left-0">

                        {isLoggedIn && (
                            <div className="px-4 py-3 border-b border-gray-100 mb-2">
                                <p className="text-sm font-semibold text-gray-800">
                                    {username}
                                </p>
                                <p className="text-xs text-gray-400">
                                    Welcome back
                                </p>
                            </div>
                        )}

                        {navItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition"
                                >
                                    <Icon size={18} />
                                    {item.name}
                                </Link>
                            );
                        })}

                        {isLoggedIn && (
                            <>
                                <div className="border-t border-gray-100 my-2" />

                                <button
                                    onClick={handleLogout}
                                    disabled={loading}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-600 
                                    hover:bg-gray-50 hover:text-red-600 transition disabled:opacity-50"
                                >
                                    <LogOut size={18} />
                                    {loading ? 'Logging out...' : 'Logout'}
                                </button>
                            </>
                        )}
                    </div>
                </>
            )}
        </nav>
    );
};

export default Navbar;
