import React, { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Calendar,
  Shield,
  Bell,
  Moon,
  Globe,
  LogOut,
  Save,
  Edit2,
  X
} from 'lucide-react';
import Button from '../../components/common/Button';
import { useSupportAuth } from '../../hooks/useSupportAuth';

const SupportProfile = () => {
  const { agent, logout } = useSupportAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: agent?.name || '',
    email: agent?.email || '',
    phone: '+1 (555) 123-4567',
    role: agent?.role || '',
    joinedDate: agent?.joinedDate || '2023-01-15',
    language: 'English',
    timezone: 'GMT-5 (EST)',
    notifications: {
      email: true,
      push: true,
      sound: false,
      mentions: true
    },
    theme: 'light',
    availability: 'available'
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNotificationChange = (type, checked) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [type]: checked
      }
    }));
  };

  const handleSave = () => {
    console.log('Saving profile:', formData);
    setIsEditing(false);
    // In real app, this would call API to update profile
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Profile & Settings</h1>
          <p className="text-gray-600">Manage your support agent profile and preferences</p>
        </div>
        <div className="flex items-center gap-3">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              <Edit2 className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${formData.availability === 'available' ? 'bg-green-500' : 'bg-gray-400'
                  }`}></div>
                <span className="text-sm text-gray-500 capitalize">{formData.availability}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-1" />
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{formData.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="w-4 h-4 inline mr-1" />
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{formData.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="w-4 h-4 inline mr-1" />
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{formData.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Join Date
                </label>
                <p className="text-gray-900 font-medium">{formData.joinedDate}</p>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Shield className="w-4 h-4 inline mr-1" />
                  Role
                </label>
                <p className="text-gray-900 font-medium">{formData.role}</p>
              </div>
            </div>
          </div>

          {/* Preferences */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Preferences</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Globe className="w-4 h-4 inline mr-1" />
                  Language
                </label>
                {isEditing ? (
                  <select
                    value={formData.language}
                    onChange={(e) => handleInputChange('language', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                ) : (
                  <p className="text-gray-900 font-medium">{formData.language}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Timezone
                </label>
                {isEditing ? (
                  <select
                    value={formData.timezone}
                    onChange={(e) => handleInputChange('timezone', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option>GMT-5 (EST)</option>
                    <option>GMT (UTC)</option>
                    <option>GMT+1 (CET)</option>
                    <option>GMT+5:30 (IST)</option>
                  </select>
                ) : (
                  <p className="text-gray-900 font-medium">{formData.timezone}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Moon className="w-4 h-4 inline mr-1" />
                  Theme
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="theme"
                      value="light"
                      checked={formData.theme === 'light'}
                      onChange={() => handleInputChange('theme', 'light')}
                      className="h-4 w-4 text-indigo-600"
                      disabled={!isEditing}
                    />
                    <span className="ml-2 text-gray-700">Light</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="theme"
                      value="dark"
                      checked={formData.theme === 'dark'}
                      onChange={() => handleInputChange('theme', 'dark')}
                      className="h-4 w-4 text-indigo-600"
                      disabled={!isEditing}
                    />
                    <span className="ml-2 text-gray-700">Dark</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="theme"
                      value="auto"
                      checked={formData.theme === 'auto'}
                      onChange={() => handleInputChange('theme', 'auto')}
                      className="h-4 w-4 text-indigo-600"
                      disabled={!isEditing}
                    />
                    <span className="ml-2 text-gray-700">Auto</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Actions */}
        <div className="space-y-6">
          {/* Notifications */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </h3>

            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Email notifications</span>
                <input
                  type="checkbox"
                  checked={formData.notifications.email}
                  onChange={(e) => handleNotificationChange('email', e.target.checked)}
                  className="h-4 w-4 text-indigo-600 rounded"
                  disabled={!isEditing}
                />
              </label>

              <label className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Push notifications</span>
                <input
                  type="checkbox"
                  checked={formData.notifications.push}
                  onChange={(e) => handleNotificationChange('push', e.target.checked)}
                  className="h-4 w-4 text-indigo-600 rounded"
                  disabled={!isEditing}
                />
              </label>

              <label className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Sound alerts</span>
                <input
                  type="checkbox"
                  checked={formData.notifications.sound}
                  onChange={(e) => handleNotificationChange('sound', e.target.checked)}
                  className="h-4 w-4 text-indigo-600 rounded"
                  disabled={!isEditing}
                />
              </label>

              <label className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Mention alerts</span>
                <input
                  type="checkbox"
                  checked={formData.notifications.mentions}
                  onChange={(e) => handleNotificationChange('mentions', e.target.checked)}
                  className="h-4 w-4 text-indigo-600 rounded"
                  disabled={!isEditing}
                />
              </label>
            </div>
          </div>

          {/* Availability */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Availability</h3>

            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="availability"
                  value="available"
                  checked={formData.availability === 'available'}
                  onChange={() => handleInputChange('availability', 'available')}
                  className="h-4 w-4 text-indigo-600"
                  disabled={!isEditing}
                />
                <span className="ml-2 text-gray-700">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  Available (Receive new tickets)
                </span>
              </label>

              <label className="flex items-center">
                <input
                  type="radio"
                  name="availability"
                  value="busy"
                  checked={formData.availability === 'busy'}
                  onChange={() => handleInputChange('availability', 'busy')}
                  className="h-4 w-4 text-indigo-600"
                  disabled={!isEditing}
                />
                <span className="ml-2 text-gray-700">
                  <span className="inline-block w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
                  Busy (Pause new tickets)
                </span>
              </label>

              <label className="flex items-center">
                <input
                  type="radio"
                  name="availability"
                  value="offline"
                  checked={formData.availability === 'offline'}
                  onChange={() => handleInputChange('availability', 'offline')}
                  className="h-4 w-4 text-indigo-600"
                  disabled={!isEditing}
                />
                <span className="ml-2 text-gray-700">
                  <span className="inline-block w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                  Offline
                </span>
              </label>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white rounded-lg border border-gray-200 p-6 border-red-200 bg-red-50">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Account</h3>

            <div className="space-y-3">
              <Button
                variant="outline"
                fullWidth
                onClick={() => alert('Password reset email sent!')}
              >
                Reset Password
              </Button>

              <Button
                variant="outline"
                fullWidth
                onClick={() => alert('Exporting data...')}
              >
                Export My Data
              </Button>

              <Button
                variant="danger"
                fullWidth
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>

            <div className="mt-4 text-sm text-gray-500">
              <p>Last login: Today, 9:30 AM</p>
              <p>IP: 192.168.1.1</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportProfile;