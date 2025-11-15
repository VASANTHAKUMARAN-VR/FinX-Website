import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner@2.0.3';
import Navbar from '../components/Navbar';
import RegistrationList from '../components/RegistrationList';
import NominationList from '../components/NominationList';
import { getRegistrations, getNominations } from '../api';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Users, Award, RefreshCw, Calendar, TrendingUp } from 'lucide-react';
import bankingBg from 'figma:asset/d04322173e967229a0346ca2631f034693f8f76d.png';

// export default function Dashboard({ setIsAuthenticated }) {
export default function Dashboard({ onLogout }) {
  const [registrations, setRegistrations] = useState([]);
  const [nominations, setNominations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('registrations');
  const navigate = useNavigate();

  const fetchData = async (showRefreshToast = false) => {
    try {
      if (showRefreshToast) {
        setRefreshing(true);
      }

     const isLoggedIn = localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {
  toast.error("Session expired. Please login again.");
  handleLogout();
  return;
}

const [regResponse, nomResponse] = await Promise.all([
  getRegistrations(),
  getNominations()
]);
      if (regResponse.success) {
        setRegistrations(regResponse.data);
      }

      if (nomResponse.success) {
        setNominations(nomResponse.data);
      }

      if (showRefreshToast) {
        toast.success('Data refreshed successfully');
      }
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userName');
  onLogout(); // ✅ Calls parent App logout
};

  const handleRefresh = () => {
    fetchData(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#1a4d5a]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#4CAF50] mx-auto mb-4"></div>
          <p className="text-white">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar onLogout={handleLogout} />
      
      {/* Hero Section with Banking Background */}
      <div 
        className="relative text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(26, 77, 90, 0.95) 0%, rgba(26, 77, 90, 0.92) 50%, rgba(20, 60, 70, 0.95) 100%), url(${bankingBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay Pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1a4d5a]/50 to-[#1a4d5a]/90"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Date Badge */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#4CAF50]/15 border-2 border-[#4CAF50]/40 rounded-full backdrop-blur-sm">
              <Calendar className="h-5 w-5 text-[#4CAF50]" />
              <span className="text-[#4CAF50] tracking-wide" style={{ fontSize: '0.95rem', fontWeight: '600', letterSpacing: '0.5px' }}>
                JANUARY 07, 2026 • COIMBATORE
              </span>
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-12">
            <h1 className="text-white mb-2" style={{ 
              fontSize: 'clamp(3.5rem, 10vw, 7rem)', 
              fontWeight: '800',
              lineHeight: '1.1',
              letterSpacing: '-0.02em'
            }}>
              FinX Conclave
            </h1>
            <div className="relative inline-block mb-8">
              <h2 className="bg-gradient-to-r from-[#C0D725] via-[#4CAF50] to-[#4CAF50] bg-clip-text text-transparent" style={{ 
                fontSize: 'clamp(3.5rem, 10vw, 7rem)', 
                fontWeight: '800',
                lineHeight: '1.1',
                letterSpacing: '-0.02em'
              }}>
                & Awards 2026
              </h2>
            </div>
            <p className="text-white/95 mb-5" style={{ 
              fontSize: '1.5rem',
              fontWeight: '500',
              letterSpacing: '0.5px'
            }}>
              Bank – NBFC – Channel Partners Summit
            </p>
            <p className="text-white/70 mb-8" style={{ 
              fontSize: '0.95rem',
              fontWeight: '400'
            }}>
              Powered by <span className="text-[#4CAF50]" style={{ fontWeight: '600' }}>BankNbfc.com</span>
            </p>
          </div>

          {/* Tagline */}
          <div className="flex items-center justify-center gap-2 mb-16">
            <TrendingUp className="h-5 w-5 text-[#4CAF50]" />
            <span className="text-[#4CAF50] italic" style={{ 
              fontSize: '1.15rem',
              fontWeight: '500'
            }}>
              "Connect. Collaborate. Create Growth."
            </span>
          </div>

          {/* Stats Cards with Dark Theme */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center transform hover:scale-105 transition-all duration-300 cursor-pointer hover:bg-white/10">
              <div className="flex justify-center mb-5">
                <div className="p-3 bg-[#4A90E2]/20 rounded-full group-hover:bg-[#4A90E2]/30 transition border border-[#4A90E2]/30">
                  <Users className="h-7 w-7 text-[#4A90E2]" />
                </div>
              </div>
              <div className="mb-2" style={{ 
                fontSize: '3.5rem',
                fontWeight: '700',
                lineHeight: '1'
              }}>
                {registrations.length}+
              </div>
              <p className="text-white/80 uppercase tracking-wide" style={{ 
                fontSize: '0.9rem',
                fontWeight: '500'
              }}>
                Attendees
              </p>
            </div>

            <div className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center transform hover:scale-105 transition-all duration-300 cursor-pointer hover:bg-white/10">
              <div className="flex justify-center mb-5">
                <div className="p-3 bg-[#FFC107]/20 rounded-full group-hover:bg-[#FFC107]/30 transition border border-[#FFC107]/30">
                  <Award className="h-7 w-7 text-[#FFC107]" />
                </div>
              </div>
              <div className="mb-2" style={{ 
                fontSize: '3.5rem',
                fontWeight: '700',
                lineHeight: '1'
              }}>
                {nominations.length}+
              </div>
              <p className="text-white/80 uppercase tracking-wide" style={{ 
                fontSize: '0.9rem',
                fontWeight: '500'
              }}>
                Awards
              </p>
            </div>

            <div className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center transform hover:scale-105 transition-all duration-300 cursor-pointer hover:bg-white/10">
              <div className="flex justify-center mb-5">
                <div className="p-3 bg-[#4CAF50]/20 rounded-full group-hover:bg-[#4CAF50]/30 transition border border-[#4CAF50]/30">
                  <TrendingUp className="h-7 w-7 text-[#4CAF50]" />
                </div>
              </div>
              <div className="mb-2" style={{ 
                fontSize: '3.5rem',
                fontWeight: '700',
                lineHeight: '1'
              }}>
                50+
              </div>
              <p className="text-white/80 uppercase tracking-wide" style={{ 
                fontSize: '0.9rem',
                fontWeight: '500'
              }}>
                Speakers
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 -mt-8">
        {/* Header Section */}
        <br></br>
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-t-4 border-t-[#4CAF50]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-[#1a4d5a] mb-2">Real-time Event Management</h3>
              <p className="text-gray-600">Monitor registrations and nominations in real-time</p>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 px-6 py-3 bg-[#4CAF50] text-white rounded-lg hover:bg-[#45a049] transition disabled:opacity-50 shadow-lg shadow-green-500/30 whitespace-nowrap"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh Data
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div 
            onClick={() => setActiveTab('registrations')}
            className={`group bg-white rounded-2xl shadow-lg p-8 border-l-8 cursor-pointer transform transition-all duration-300 hover:scale-[1.02] ${
              activeTab === 'registrations' 
                ? 'border-l-[#4CAF50] shadow-[#4CAF50]/20 shadow-2xl' 
                : 'border-l-gray-300 hover:border-l-[#4CAF50]'
            }`}
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <p className="text-gray-600 text-sm uppercase tracking-wide mb-2">Total Registrations</p>
                <div className="text-5xl text-[#1a4d5a] mb-3">{registrations.length}</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Event participants registered for FinX Conclave & Awards 2026
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-[#4CAF50]/10 to-[#4CAF50]/20 rounded-2xl group-hover:from-[#4CAF50]/20 group-hover:to-[#4CAF50]/30 transition">
                <Users className="h-8 w-8 text-[#4CAF50]" />
              </div>
            </div>
            <div className="flex items-center text-[#4CAF50] text-sm">
              <span>View details</span>
              <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          <div 
            onClick={() => setActiveTab('nominations')}
            className={`group bg-white rounded-2xl shadow-lg p-8 border-l-8 cursor-pointer transform transition-all duration-300 hover:scale-[1.02] ${
              activeTab === 'nominations' 
                ? 'border-l-[#FFC107] shadow-[#FFC107]/20 shadow-2xl' 
                : 'border-l-gray-300 hover:border-l-[#FFC107]'
            }`}
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <p className="text-gray-600 text-sm uppercase tracking-wide mb-2">Total Nominations</p>
                <div className="text-5xl text-[#1a4d5a] mb-3">{nominations.length}</div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Award nominations submitted for recognition
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-[#FFC107]/10 to-[#FFC107]/20 rounded-2xl group-hover:from-[#FFC107]/20 group-hover:to-[#FFC107]/30 transition">
                <Award className="h-8 w-8 text-[#FFC107]" />
              </div>
            </div>
            <div className="flex items-center text-[#FFC107] text-sm">
              <span>View details</span>
              <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Data Tables */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2 bg-white shadow-lg rounded-full p-1 border border-gray-200">
            <TabsTrigger 
              value="registrations" 
              className="rounded-full data-[state=active]:bg-[#4CAF50] data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
            >
              <Users className="h-4 w-4 mr-2" />
              Registrations
            </TabsTrigger>
            <TabsTrigger 
              value="nominations"
              className="rounded-full data-[state=active]:bg-[#4CAF50] data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
            >
              <Award className="h-4 w-4 mr-2" />
              Nominations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="registrations" className="space-y-4">
            <RegistrationList registrations={registrations} />
          </TabsContent>

          <TabsContent value="nominations" className="space-y-4">
            <NominationList nominations={nominations} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}