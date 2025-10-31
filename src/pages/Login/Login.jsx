import React from 'react';
import { Link } from 'react-router';
import photo from './download1.jpg';
const Login = () => {
    return (
        <div
            className="flex justify-center min-h-screen items-center bg-cover bg-center"
            style={{ backgroundImage: `url(${photo})` }}
        >
            <div className="card w-full max-w-sm shrink-0 shadow-2xl py-5 bg-black/50 backdrop-blur-sm border border-gray-600 text-white">
                <h2 className="text-2xl font-semibold text-center">Login to your Account</h2>
                <div className="card-body">
                    <fieldset className="fieldset space-y-1.5">
                        <label className="font-semibold text-gray-300">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="input transition-all duration-300 bg-white/10 border border-gray-400 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
                            placeholder="Enter your email"
                            required
                        />

                        <label className="font-semibold text-gray-300">Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            className="input transition-all duration-300 bg-white/10 border border-gray-400 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
                        />

                        <div className="flex justify-between items-center pt-2">
                            <a className="text-sm text-green-600 hover:underline" href="#">
                                Forgot password?
                            </a>
                        </div>

                        <button
                            type="submit"
                            className="btn mt-4 w-full bg-gradient-to-r from-green-950 to-green-600 hover:from-green-700 hover:to-green-600 border-none"
                        >
                            Login
                        </button>
                        <div className="flex w-full flex-col">

                            <div className="divider before:bg-green-800 after:bg-green-800" >OR</div>
                        </div>
                        {/* Google Sign-in */}
                        <button
                            type="button"
                            className="btn bg-white text-black border-white flex items-center justify-center gap-2 "
                        >
                            <svg
                                aria-label="Google logo"
                                width="18"
                                height="18"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 512 512"
                            >
                                <g>
                                    <path d="M0 0H512V512H0" fill="#fff" />
                                    <path
                                        fill="#34a853"
                                        d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                                    />
                                    <path
                                        fill="#4285f4"
                                        d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                                    />
                                    <path
                                        fill="#fbbc02"
                                        d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                                    />
                                    <path
                                        fill="#ea4335"
                                        d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                                    />
                                </g>
                            </svg>
                            Register with Google
                        </button>

                        <p className="font-semibold text-center pt-5">
                            Don’t have an account?{" "}
                            <Link to="/auth/register" className="text-green-600 hover:underline">
                                Register
                            </Link>
                        </p>
                    </fieldset>
                </div>
            </div>
        </div>
    );
};

export default Login;
