import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { login } from '../api';
import logoImage from 'figma:asset/a6e96833918db1afed781cc9bc9359953ff6e0b0.png';

export default function Login({ setIsAuthenticated }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!email || !password) {
    toast.error('Please fill in all fields');
    return;
  }

  setLoading(true);

  const response = await login(email, password);

  if (response.success === true || response.success === "true") {

    // ✅ Store Full Name properly
    localStorage.setItem("userName", response.fullName);
    localStorage.setItem("userEmail", response.email);
    localStorage.setItem("isLoggedIn", "true");

    // ✅ Update Navbar immediately
    window.dispatchEvent(new Event("storage"));

    toast.success("Login successful!");
    setIsAuthenticated(true);
    navigate("/dashboard");
  } else {
    toast.error(response.message);
  }

  setLoading(false);
};

  return (
    <div className="min-h-screen finx-gradient-bg flex items-center justify-center px-4 py-8 relative overflow-hidden">

      <div className="max-w-md w-full relative z-10">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <img src={logoImage} alt="FinX Logo" className="mx-auto h-20 w-auto mb-6" />
            <h1 className="text-[#0a2540] mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to access your dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-[#0a2540] mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition bg-white text-gray-900"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-[#0a2540] mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4CAF50] focus:border-transparent transition bg-white text-gray-900"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#4CAF50] text-white py-3 rounded-lg hover:bg-[#45a049] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg shadow-green-500/30"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            New user accounts can be created by administrators.
          </div>
        </div>
      </div>
    </div>
  );
}
