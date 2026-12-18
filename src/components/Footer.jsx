import { FaLinkedinIn, FaInstagram, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200 px-6 py-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

                <div>
                    <h2 className="text-lg font-bold text-gray-800">
                        Blogster<span className="text-blue-600">Zone</span>
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Share your thoughts. Inspire the world.
                    </p>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-500">
                    <a href="#" className="hover:text-blue-600 transition">About</a>
                    <a href="#" className="hover:text-blue-600 transition">Privacy</a>
                    <a href="#" className="hover:text-blue-600 transition">Terms</a>
                    <a href="#" className="hover:text-blue-600 transition">Contact</a>
                </div>

                <div className="flex items-center gap-4">
                    <a href="#" aria-label="LinkedIn" className="text-gray-500 hover:text-blue-600 transition">
                        <FaLinkedinIn size={19} />
                    </a>

                    <a href="#" aria-label="Instagram" className="text-gray-500 hover:text-pink-600 transition">
                        <FaInstagram size={19} />
                    </a>

                    <a href="#" aria-label="Email" className="text-gray-500 hover:text-blue-600 transition">
                        <FaEnvelope size={19} />
                    </a>
                </div>

            </div>

            <div className="max-w-7xl mx-auto border-t border-gray-100 mt-5 pt-4 text-center">
                <p className="text-xs text-gray-400">
                    © {new Date().getFullYear()} Blogster Zone. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
