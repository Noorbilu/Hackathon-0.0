import React from 'react';
import { Link } from 'react-router';
import photo from './download2.jpg';

const Register = () => {
  return (
    <div
      className="flex justify-center min-h-screen items-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${photo})` }}
    >
      <div className="card w-full max-w-sm shrink-0 shadow-2xl py-6 px-5 
                      bg-black/40 backdrop-blur-sm border border-white/10 
                      text-white rounded-2xl">
        <h2 className="text-2xl font-semibold text-center mb-4">
          Register Your Account
        </h2>

        <div className="card-body">
          <fieldset className="fieldset space-y-1.5">
            {/* Name */}
            <label className="font-semibold text-gray-300">Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className="input transition-all duration-300 bg-white/5 border border-gray-400 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
            />

            {/* Photo URL */}
            <label className="font-semibold text-gray-300">Photo URL</label>
            <input
              type="text"
              name="photo"
              placeholder="Enter photo URL"
              required
              className="input transition-all duration-300 bg-white/5 border border-gray-400 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
            />

            {/* Email */}
            <label className="font-semibold text-gray-300">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="input transition-all duration-300 bg-white/5 border border-gray-400 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
            />

            {/* Password */}
            <label className="font-semibold text-gray-300">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
              className="input transition-all duration-300 bg-white/5 border border-gray-400 text-white placeholder-gray-400 focus:border-green-500 focus:outline-none"
            />

            {/* Register Button */}

            <button
              type="submit"
              className="btn mt-4 w-full bg-gradient-to-r from-green-950 to-green-600 hover:from-green-700 hover:to-green-600 border-none"
            >
              Register
            </button>



            <div className="flex w-full flex-col">

              <div className="divider before:bg-green-800 after:bg-green-800" >OR</div>
            </div>
            {/* Google Sign-in */}
            <button
              type="button"
              className="btn bg-white text-black border-white flex items-center justify-center gap-2"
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

            {/* Login Link */}
            <p className="font-semibold text-center pt-5">
              Already have an account?{" "}
              <Link to="/auth/login" className="text-green-500 hover:underline">
                Login
              </Link>
            </p>
          </fieldset>
        </div>
      </div>
    </div>
  );
};

export default Register;
