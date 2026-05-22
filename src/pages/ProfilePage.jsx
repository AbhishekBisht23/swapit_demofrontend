import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Btn } from '../components/ui/index.jsx';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) return null;

  const addr = user.location?.address;
  const hasLocation = addr && (addr.city || addr.country);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 animate-fade-up">
      {/* Card */}
      <div className="bg-white rounded-3xl border border-cream-200 overflow-hidden shadow-sm">
        {/* Banner */}
        <div className="h-24 bg-gradient-to-br from-forest-700 to-forest-900 relative">
          <div className="absolute inset-0 opacity-20"
            style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, #d1b36a, transparent 60%)' }}
          />
        </div>

        {/* Avatar */}
        <div className="px-6 pb-6">
          <div className="-mt-10 mb-4 flex items-end justify-between">
            <img
              src={user.avatar}
              alt={user.fullname}
              className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-md"
              onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${user.fullname}&background=437f43&color=fff&size=80`; }}
            />
            <Btn variant="ghost" className="text-sm">Edit Profile</Btn>
          </div>

          <h1 className="font-display font-black text-2xl text-forest-900">{user.fullname}</h1>
          <p className="text-forest-400 text-sm mb-4">@{user.username}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: 'Email', value: user.email, icon: '✉️' },
              { label: 'Phone', value: user.phoneNo, icon: '📞' },
              hasLocation && { label: 'Location', value: [addr.localArea, addr.city, addr.state, addr.country].filter(Boolean).join(', '), icon: '📍' },
            ].filter(Boolean).map(item => (
              <div key={item.label} className="bg-cream-50 rounded-xl p-3 border border-cream-100">
                <p className="text-xs text-forest-400 mb-0.5">{item.icon} {item.label}</p>
                <p className="text-forest-800 text-sm font-medium">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <button onClick={() => navigate('/my-items')} className="bg-white rounded-2xl border border-cream-200 hover:border-forest-300 hover:shadow-md transition-all p-5 text-left group">
          <div className="text-2xl mb-2">📦</div>
          <p className="font-display font-bold text-forest-900 text-lg group-hover:text-forest-700">My Items</p>
          <p className="text-forest-400 text-xs">Manage your listings</p>
        </button>
        <button onClick={() => navigate('/swaps')} className="bg-white rounded-2xl border border-cream-200 hover:border-forest-300 hover:shadow-md transition-all p-5 text-left group">
          <div className="text-2xl mb-2">🔄</div>
          <p className="font-display font-bold text-forest-900 text-lg group-hover:text-forest-700">Swaps</p>
          <p className="text-forest-400 text-xs">View swap requests</p>
        </button>
      </div>

      {/* Logout */}
      <div className="mt-6">
        <Btn variant="danger" onClick={handleLogout} className="w-full py-3 text-base">
          Sign Out
        </Btn>
      </div>
    </div>
  );
}
