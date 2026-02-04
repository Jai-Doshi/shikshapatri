import React, { useEffect, useState } from 'react';
import { useAppStore } from '../lib/store';
import { supabase } from '../lib/supabase';
import { Database } from '../types/supabase';
import { Link } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { ArrowRight, BookMarked, Pencil, Key, Lock, Sun, Moon, LogOut, X, Eye, EyeOff } from 'lucide-react';

type Profile = Database['public']['Tables']['user_profiles']['Row'];

const ProfilePage: React.FC = () => {
  const { theme, setTheme, user, verses, getNextVerse } = useAppStore();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    mobile: ''
  });

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      try {
        const { data, error } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (error) throw error;
        setProfile(data);
        setFormData({
          username: data.username || '',
          mobile: data.mobile || ''
        });
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (newPassword !== confirmPassword) {
      setError("New passwords don't match");
      toast.error("New passwords don't match");
      return;
    }

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) throw error;

      toast.success('Password updated successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setShowPasswordModal(false);
    } catch (error) {
      setError((error as Error).message);
      toast.error((error as Error).message);
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile) return;

    try {
      const { error } = await supabase
        .from('user_profiles')
        .update({
          username: formData.username,
          mobile: formData.mobile,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', user.id);

      if (error) throw error;

      setProfile({
        ...profile,
        username: formData.username,
        mobile: formData.mobile,
        updated_at: new Date().toISOString()
      });

      toast.success('Profile updated successfully');
      setModalOpen(false);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  // Logout handler
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Logout error:', error.message);
    } else {
      window.location.href = '/'; // redirect to home or login page after logout
    }
  };

  if (!user || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 flex items-center justify-center">
        <div className="text-orange-800 dark:text-orange-200">Loading...</div>
      </div>
    );
  }

  const nextVerseId =
    profile && verses.length > 0
      ? getNextVerse(profile.last_verse_id)?.id
      : 1;

  const readingProgress = profile?.last_verse_id
    ? Math.min(100, (profile.last_verse_id / verses.length) * 100)
    : 0;

  return (
    <div className="max-w-3xl mx-auto py-6 px-4 text-center relative">
      <Toaster position="top-center" />
      {/* Dark Mode Toggle */}
      <button
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        className="absolute top-0 right-2 w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-800 flex items-center justify-center shadow-md hover:scale-110 transition-transform"
        title="Toggle Theme"
      >
        <Moon className="h-5 w-5 text-orange-700 dark:hidden" />
        <Sun className="h-5 w-5 text-orange-100 hidden dark:block" />
      </button>

      <div className="relative mx-auto w-36 h-36">
        {/* SVG Circular Progress */}
        <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" stroke="#fed7aa" strokeWidth="8" fill="none" />
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="#ea580c"
            strokeWidth="4"
            fill="none"
            strokeDasharray="282.74"
            strokeDashoffset={282.74 - (282.74 * readingProgress) / 100}
            strokeLinecap="round"
          />
        </svg>

        {/* Profile Image */}
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center rounded-full">
          <img
            src="/favicon.png"
            alt="Profile"
            className="h-28 w-28 p-1 rounded-full object-cover"
          />
          <button
            onClick={() => setModalOpen(true)}
            className="absolute bottom-1 right-2 bg-white dark:bg-orange-800 border border-orange-300 dark:border-orange-600 p-2 rounded-full shadow-md"
          >
            <Pencil className="h-4 w-4 text-orange-700 dark:text-orange-200" />
          </button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="mt-4">
        <h1 className="text-2xl font-bold text-orange-800 dark:text-orange-200">
          {profile?.username}
        </h1>
        <p className="text-orange-600 dark:text-orange-400">{user.email}</p>
        {profile?.mobile && (
          <p className="text-orange-600 dark:text-orange-400">{profile.mobile}</p>
        )}
      </div>

      {/* Achievement Badges */}
      <div className="mt-6 flex flex-wrap gap-2 justify-center text-center">
        {profile?.reading_streak >= 365 && (
          <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-3 py-1 rounded dark:bg-yellow-900 dark:text-yellow-300">
            🥇 1-Year Reading Streak!
          </span>
        )}
        {profile?.reading_streak >= 30 && (
          <span className="bg-orange-100 text-orange-800 text-xs font-medium px-3 py-1 rounded dark:bg-orange-900 dark:text-orange-300">
            📅 30-Day Milestone!
          </span>
        )}
        {profile?.reading_streak >= 14 && (
          <span className="bg-red-100 text-red-800 text-xs font-medium px-3 py-1 rounded dark:bg-red-900 dark:text-red-300">
            🔥 Two Weeks Strong!
          </span>
        )}
        {profile?.reading_streak >= 7 && (
          <span className="bg-pink-100 text-pink-800 text-xs font-medium px-3 py-1 rounded dark:bg-pink-900 dark:text-pink-300">
            🔥 1-Week Streak!
          </span>
        )}
        {profile?.completions >= 1 && (
          <span className="bg-green-100 text-green-800 text-xs font-medium px-3 py-1 rounded dark:bg-green-900 dark:text-green-300">
            🏆 First Completion!
          </span>
        )}
      </div>


      {/* Stats Row */}
      <div className="mt-10 grid grid-cols-3 text-center text-orange-800 dark:text-orange-200 font-semibold">
        <div>
          <p className="text-2xl font-bold">{profile?.reading_streak || 0}</p>
          <p className="text-xs">Reading Streak</p>
        </div>
        <div>
          <p className="text-2xl font-bold">{profile?.avg_time_spent || 0}</p>
          <p className="text-xs">Avg Time Spent</p>
        </div>
        <div>
          <p className="text-2xl font-bold">{profile?.completions || 0}</p>
          <p className="text-xs">Complete Reading</p>
        </div>
      </div>

      {/* Continue Reading */}
      <Link
        to={`/verse/${nextVerseId}`}
        className="block bg-orange-50 dark:bg-orange-900 border border-orange-200 dark:border-orange-800 rounded-lg py-4 px-5 mt-6 transition hover:bg-orange-100 dark:hover:bg-orange-800"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-200 flex items-center">
              <BookMarked className="w-6 h-6 mr-3" />
              Continue Reading
            </h3>
          </div>
          <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
            {nextVerseId}
          </div>
        </div>
      </Link>

      {/* Password Change */}
      <div className="block bg-orange-50 dark:bg-orange-900 border border-orange-200 dark:border-orange-800 rounded-lg py-4 px-5 mt-6 transition hover:bg-orange-100 dark:hover:bg-orange-800">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-200 flex items-center">
            <Lock className="w-6 h-6 mr-3" />
            Change Password
          </h3>
          <button
            onClick={() => setShowPasswordModal(true)}
            className="text-orange-600 dark:text-orange-200 hover:text-orange-700 dark:hover:text-orange-300"
          >
            <Key className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </button>
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="mt-6 w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg shadow-md transition flex items-center justify-center gap-2"
      >
        <LogOut className="w-5 h-5" />
        <span>Logout</span>
      </button>

      {/* Edit Profile Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black bg-opacity-50 backdrop-blur-sm p-1">
          <div className="bg-white dark:bg-orange-900 w-full max-w-md rounded-t-2xl p-6 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-orange-800 dark:text-orange-200">Edit Profile</h2>
              <button
                onClick={() => setModalOpen(false)}
                className="text-orange-600 dark:text-orange-300 text-sm"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <form onSubmit={handleProfileUpdate} className="space-y-4 text-start">
              <div>
                <label className="block text-gray-700 dark:text-gray-200 font-medium mb-2">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full p-2 rounded border border-orange-300 dark:border-orange-700 dark:bg-orange-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 dark:text-gray-200 font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={user.email}
                  className="w-full p-2 rounded border border-orange-300 dark:border-orange-700 dark:bg-orange-950 dark:text-white bg-gray-100 dark:bg-orange-800 cursor-not-allowed"
                  disabled
                />
              </div>
              <div>
                <label className="block text-gray-700 dark:text-gray-200 font-medium mb-2">
                  Mobile
                </label>
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full p-2 rounded border border-orange-300 dark:border-orange-700 dark:bg-orange-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end justify-center p-1">
          <div className="bg-white dark:bg-orange-900 w-full max-w-md rounded-xl shadow-lg">
            <div className="flex justify-between p-6 border-b border-orange-200 dark:border-orange-800">
              <h3 className="text-lg font-semibold text-orange-800 dark:text-orange-200">Change Password</h3>
              <button
                onClick={() => setShowPasswordModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              {error && (
                <div className="bg-red-50 dark:bg-red-900/50 text-red-700 dark:text-red-200 p-3 rounded-md mb-4">
                  {error}
                </div>
              )}

              <form onSubmit={handlePasswordChange} className="space-y-4">
                <div>
                  <label className="block text-start text-orange-800 dark:text-orange-200 font-medium mb-2">
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      type={showCurrentPassword ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-orange-300 dark:bg-orange-950 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-3 top-2.5 text-gray-500 dark:text-gray-400"
                    >
                      {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-start text-orange-800 dark:text-orange-200 font-medium mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-orange-300 dark:bg-orange-950 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-2.5 text-gray-500 dark:text-gray-400"
                    >
                      {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-start text-orange-800 dark:text-orange-200 font-medium mb-2">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3 py-2 border border-orange-300 dark:bg-orange-950 dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-2.5 text-gray-500 dark:text-gray-400"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setShowPasswordModal(false)}
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
                  >
                    Update Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;