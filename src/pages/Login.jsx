import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { loginUser, googleLoginUser } from "../api/auth";
import { ErrorCatcher } from '../components/ErrorCatcher';
import GoogleLoginButton from '../components/GoogleLoginButton';




const Login = () => {
    const [submitting, setSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const credentials = {
            email: formData.get("email"),
            password: formData.get("password")
        };
        
        setSubmitting(true)
        try {
            const response = await loginUser(credentials);
            const data = response.data;

            localStorage.setItem("access", data.access);
            localStorage.setItem("refresh", data.refresh);
            localStorage.setItem("username", data.username);

            toast.success("Login successful!");

            navigate("/");
        } catch (error) {
            toast.error(ErrorCatcher(error));
        }finally{
            setSubmitting(false)
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 px-4 py-10">

            <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-sm p-8">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Welcome Back
                    </h1>
                    <p className="text-sm text-gray-500 mt-2">
                        Sign in to continue to Blogster Zone
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                required
                                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg outline-none 
                                focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <Lock
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Enter your password"
                                required
                                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 
                                focus:ring-blue-100 focus:border-blue-500 transition"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? (
                                    <EyeOff size={19} />
                                ) : (
                                    <Eye size={19} />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <a
                            href="/forgot-password"
                            className="text-sm text-blue-600 hover:text-blue-700"
                        >
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition"
                        disabled={submitting}
                    >
                        {submitting ? "Signing..." : "Sign In"}
                    </button>

                </form>

                <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 border-t border-gray-200"></div>
                    <span className="text-sm text-gray-400">OR</span>
                    <div className="flex-1 border-t border-gray-200"></div>
                </div>
                <div className='w-full flex justify-center'>
                    <GoogleLoginButton />
                </div>
                

                <p className="text-center text-sm text-gray-500 mt-7">
                    Don't have an account?{' '}
                    <a
                        href="/register"
                        className="text-blue-600 font-medium hover:text-blue-700"
                    >
                        Create account
                    </a>
                </p>

            </div>
        </div>
    );
};

export default Login;