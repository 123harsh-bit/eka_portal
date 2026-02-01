import React, { useState, useEffect } from 'react';
import { Video, Calendar, Link2, Filter, LogOut, Check, Clock, Bell, X, Download, PlayCircle, Zap } from 'lucide-react';

const EkaDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Demo credentials
  const credentials = {
    admin: { email: 'admin@eka.com', password: 'admin123' },
    client: { email: 'client@trucave.com', password: 'client123' }
  };

  const statusOptions = [
    { value: 'idea', label: 'Idea', color: 'bg-gray-100 text-gray-700 border-gray-300', icon: '💡', gradient: 'from-gray-400 to-gray-500' },
    { value: 'scripting', label: 'Scripting', color: 'bg-blue-100 text-blue-700 border-blue-300', icon: '📝', gradient: 'from-blue-500 to-blue-600' },
    { value: 'shooting', label: 'Shooting', color: 'bg-purple-100 text-purple-700 border-purple-300', icon: '🎬', gradient: 'from-purple-500 to-purple-600' },
    { value: 'editing', label: 'Editing', color: 'bg-orange-100 text-orange-700 border-orange-300', icon: '✂️', gradient: 'from-orange-500 to-orange-600' },
    { value: 'internal_review', label: 'Internal Review', color: 'bg-indigo-100 text-indigo-700 border-indigo-300', icon: '🔍', gradient: 'from-indigo-500 to-indigo-600' },
    { value: 'client_review', label: 'Ready for Review', color: 'bg-pink-100 text-pink-700 border-pink-300', icon: '👀', gradient: 'from-pink-500 to-pink-600' },
    { value: 'approved', label: 'Approved', color: 'bg-cyan-100 text-cyan-700 border-cyan-300', icon: '✓', gradient: 'from-cyan-500 to-cyan-600' },
    { value: 'ready', label: 'Ready to Upload', color: 'bg-amber-100 text-amber-700 border-amber-300', icon: '⏳', gradient: 'from-amber-500 to-amber-600' },
    { value: 'live', label: 'Live', color: 'bg-green-100 text-green-700 border-green-300', icon: '✅', gradient: 'from-green-500 to-green-600' }
  ];

  const initialVideos = [
    { id: 1, title: 'New Collection Launch Video', status: 'live', date: '2026-02-05', link: 'https://instagram.com/trucave', notes: 'First video of the campaign', downloadUrl: '', uploadedFile: null },
    { id: 2, title: 'Flash Sale Announcement', status: 'client_review', date: '2026-02-10', link: '', notes: 'Sent to client for final approval', downloadUrl: 'https://drive.google.com/file/d/example', uploadedFile: null },
    { id: 3, title: 'Fashion Styling Tips for Winter', status: 'shooting', date: '2026-02-12', link: '', notes: 'Shot at Tirupati store location', downloadUrl: '', uploadedFile: null },
    { id: 4, title: 'Behind the Scenes - Quality Check', status: 'internal_review', date: '2026-02-15', link: '', notes: 'Manager needs to review before client', downloadUrl: 'https://drive.google.com/file/d/example2', uploadedFile: null },
    { id: 5, title: 'Fashion Dark Secret: Fast Fashion Impact', status: 'idea', date: '2026-02-18', link: '', notes: 'Position Trucave as ethical alternative', downloadUrl: '', uploadedFile: null },
    { id: 6, title: 'Customer Testimonial Montage', status: 'approved', date: '2026-02-20', link: '', notes: 'Client loved it! Ready for upload', downloadUrl: '', uploadedFile: null },
    { id: 7, title: 'Premium Fabric Explained', status: 'editing', date: '2026-02-22', link: '', notes: 'Close-up shots look great', downloadUrl: '', uploadedFile: null },
    { id: 8, title: 'Weekend Offer - Limited Stock', status: 'scripting', date: '2026-02-25', link: '', notes: 'Time-sensitive content', downloadUrl: '', uploadedFile: null },
    { id: 9, title: 'Tirupati Fashion Culture', status: 'idea', date: '2026-02-27', link: '', notes: 'Local heritage angle', downloadUrl: '', uploadedFile: null },
    { id: 10, title: 'How We Source Original Brands', status: 'idea', date: '2026-02-28', link: '', notes: 'Trust-building content', downloadUrl: '', uploadedFile: null }
  ];

  const [videos, setVideos] = useState(() => {
    const saved = localStorage.getItem('ekaContentDashboard');
    return saved ? JSON.parse(saved) : initialVideos;
  });

  const [clientName, setClientName] = useState(() => {
    return localStorage.getItem('ekaClientName') || 'Trucave';
  });

  const [projectTitle, setProjectTitle] = useState(() => {
    return localStorage.getItem('ekaProjectTitle') || 'March Video Bundle 2026';
  });

  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    localStorage.setItem('ekaContentDashboard', JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem('ekaClientName', clientName);
  }, [clientName]);

  useEffect(() => {
    localStorage.setItem('ekaProjectTitle', projectTitle);
  }, [projectTitle]);

  useEffect(() => {
    const savedNotifications = localStorage.getItem('ekaNotifications');
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ekaNotifications', JSON.stringify(notifications));
  }, [notifications]);

  const addNotification = (message, type, videoTitle) => {
    const notification = {
      id: Date.now(),
      message,
      type,
      videoTitle,
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [notification, ...prev].slice(0, 20));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');

    if (loginEmail === credentials.admin.email && loginPassword === credentials.admin.password) {
      setUserRole('admin');
      setIsLoggedIn(true);
      localStorage.setItem('ekaUserRole', 'admin');
    } else if (loginEmail === credentials.client.email && loginPassword === credentials.client.password) {
      setUserRole('client');
      setIsLoggedIn(true);
      localStorage.setItem('ekaUserRole', 'client');
    } else {
      setLoginError('Invalid email or password');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setLoginEmail('');
    setLoginPassword('');
    localStorage.removeItem('ekaUserRole');
  };

  useEffect(() => {
    const savedRole = localStorage.getItem('ekaUserRole');
    if (savedRole) {
      setUserRole(savedRole);
      setIsLoggedIn(true);
    }
  }, []);

  const updateVideoStatus = (videoId, newStatus) => {
    const video = videos.find(v => v.id === videoId);
    const oldStatus = video.status;
    
    setVideos(videos.map(v => 
      v.id === videoId ? { ...v, status: newStatus } : v
    ));

    const statusConfig = statusOptions.find(s => s.value === newStatus);
    addNotification(
      `Status updated to "${statusConfig.label}"`,
      'status',
      video.title
    );
  };

  const updateVideoLink = (videoId, newLink) => {
    setVideos(videos.map(video => 
      video.id === videoId ? { ...video, link: newLink } : video
    ));
  };

  const updateDownloadUrl = (videoId, newUrl) => {
    const video = videos.find(v => v.id === videoId);
    setVideos(videos.map(v => 
      v.id === videoId ? { ...v, downloadUrl: newUrl } : v
    ));
    
    if (newUrl && video.status === 'internal_review') {
      addNotification(
        'Video uploaded for internal review',
        'upload',
        video.title
      );
    }
  };

  const approveVideo = (videoId) => {
    const video = videos.find(v => v.id === videoId);
    updateVideoStatus(videoId, 'approved');
    addNotification(
      'Video approved by client! Ready for publishing',
      'approval',
      video.title
    );
  };

  const getStatusConfig = (status) => {
    return statusOptions.find(s => s.value === status) || statusOptions[0];
  };

  const calculateProgress = () => {
    const completed = videos.filter(v => v.status === 'live').length;
    const total = videos.length;
    return { completed, total, percentage: Math.round((completed / total) * 100) };
  };

  const filteredVideos = videos.filter(video => {
    if (filterStatus === 'all') return true;
    if (filterStatus === 'inProgress') return video.status !== 'live';
    if (filterStatus === 'completed') return video.status === 'live';
    return video.status === filterStatus;
  });

  const progress = calculateProgress();
  const unreadNotifications = notifications.filter(n => !n.read).length;

  // Convert Google Drive link to direct download link
  const getDirectDownloadLink = (driveUrl) => {
    if (!driveUrl) return '';
    
    // Extract file ID from various Google Drive URL formats
    let fileId = '';
    
    if (driveUrl.includes('/file/d/')) {
      fileId = driveUrl.split('/file/d/')[1].split('/')[0];
    } else if (driveUrl.includes('id=')) {
      fileId = driveUrl.split('id=')[1].split('&')[0];
    }
    
    if (fileId) {
      return `https://drive.google.com/uc?export=download&id=${fileId}`;
    }
    
    return driveUrl;
  };

  const markNotificationRead = (notificationId) => {
    setNotifications(notifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    ));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-md w-full">
          <div className="text-center mb-8">
            {/* Logo placeholder - replace with actual Eka logo */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
              <span className="text-white text-3xl font-bold">Eka</span>
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
              Content Portal
            </h1>
            <p className="text-slate-600">Manage your video campaigns</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none transition-colors"
                placeholder="Enter your password"
                required
              />
            </div>

            {loginError && (
              <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3.5 px-4 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <p className="text-xs text-slate-500 text-center mb-3 font-semibold">Demo Credentials:</p>
            <div className="grid gap-2 text-xs">
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-3 rounded-xl border border-indigo-200">
                <p className="font-bold text-indigo-800 mb-1">Admin Access:</p>
                <p className="text-slate-700">📧 admin@eka.com</p>
                <p className="text-slate-700">🔑 admin123</p>
              </div>
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-3 rounded-xl border border-pink-200">
                <p className="font-bold text-pink-800 mb-1">Client Access:</p>
                <p className="text-slate-700">📧 client@trucave.com</p>
                <p className="text-slate-700">🔑 client123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Client View
  if (userRole === 'client') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        {/* Top Bar */}
        <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">Eka</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">{clientName}</h1>
                <p className="text-xs text-slate-500">{projectTitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <Bell size={22} className="text-slate-600" />
                {unreadNotifications > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {unreadNotifications}
                  </span>
                )}
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors font-medium"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto p-4 md:p-8">
          {/* Notifications Panel */}
          {showNotifications && (
            <div className="mb-6 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 flex items-center justify-between">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <Bell size={20} />
                  Notifications ({notifications.length})
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={clearAllNotifications}
                    className="text-white text-sm hover:bg-white/20 px-3 py-1 rounded-lg transition-colors"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-slate-400">
                    <Bell size={48} className="mx-auto mb-3 opacity-30" />
                    <p>No notifications yet</p>
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      onClick={() => markNotificationRead(notif.id)}
                      className={`p-4 border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors ${
                        !notif.read ? 'bg-indigo-50' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${!notif.read ? 'bg-indigo-600' : 'bg-slate-300'}`} />
                        <div className="flex-1">
                          <p className="font-semibold text-slate-800 text-sm">{notif.videoTitle}</p>
                          <p className="text-slate-600 text-sm">{notif.message}</p>
                          <p className="text-xs text-slate-400 mt-1">
                            {new Date(notif.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Progress */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6 border border-slate-200">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-slate-700">Campaign Progress</span>
                <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {progress.completed} / {progress.total}
                </span>
              </div>
              <div className="relative w-full h-8 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500 shadow-lg"
                  style={{ width: `${progress.percentage}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-white drop-shadow-lg">{progress.percentage}% Complete</span>
                </div>
              </div>
            </div>
          </div>

          {/* Client Video Grid */}
          <div className="grid md:grid-cols-2 gap-5">
            {videos.map((video, index) => {
              const statusConfig = getStatusConfig(video.status);
              const isLive = video.status === 'live';
              const isClientReview = video.status === 'client_review';
              const isApproved = video.status === 'approved';
              
              return (
                <div 
                  key={video.id}
                  className={`bg-white rounded-2xl shadow-lg p-6 border-2 transition-all hover:shadow-2xl ${
                    isLive ? 'border-green-400 bg-gradient-to-br from-green-50 to-white' : 
                    isClientReview ? 'border-pink-400 bg-gradient-to-br from-pink-50 to-white' :
                    isApproved ? 'border-cyan-400 bg-gradient-to-br from-cyan-50 to-white' :
                    'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 w-7 h-7 rounded-full flex items-center justify-center shadow-lg">
                          {index + 1}
                        </span>
                        <span className={`text-xs px-3 py-1.5 rounded-full border-2 font-bold ${statusConfig.color}`}>
                          {statusConfig.icon} {statusConfig.label}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-800 text-lg leading-tight mb-2">{video.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Calendar size={14} />
                        <span>{video.date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Review & Download Section */}
                  {isClientReview && video.downloadUrl && (
                    <div className="mb-4 p-5 bg-gradient-to-br from-pink-50 to-pink-100 border-2 border-pink-300 rounded-2xl shadow-md">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center animate-pulse shadow-lg">
                          <span className="text-white text-3xl">👀</span>
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-pink-900 text-lg">Ready for Review!</p>
                          <p className="text-xs text-pink-700">Download and watch your video</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <a
                          href={getDirectDownloadLink(video.downloadUrl)}
                          download
                          className="block w-full bg-gradient-to-r from-pink-600 to-pink-500 text-white text-center py-4 rounded-xl font-bold hover:from-pink-700 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                          <div className="flex items-center justify-center gap-2">
                            <Download size={22} />
                            Download Video Now
                          </div>
                        </a>
                        <button
                          onClick={() => approveVideo(video.id)}
                          className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-3.5 rounded-xl font-bold hover:from-green-700 hover:to-green-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                        >
                          <Check size={22} />
                          Approve & Publish
                        </button>
                      </div>
                    </div>
                  )}

                  {isClientReview && !video.downloadUrl && (
                    <div className="mb-4 p-4 bg-amber-50 border-2 border-amber-300 rounded-xl">
                      <div className="flex items-center gap-2">
                        <Clock className="text-amber-600" size={20} />
                        <div>
                          <p className="font-semibold text-amber-900 text-sm">Almost Ready!</p>
                          <p className="text-xs text-amber-700">We're preparing your video</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Approved */}
                  {isApproved && (
                    <div className="mb-4 p-4 bg-gradient-to-r from-cyan-50 to-cyan-100 border-2 border-cyan-300 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-full flex items-center justify-center shadow-lg">
                          <Check className="text-white" size={24} />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-cyan-900">You Approved This!</p>
                          <p className="text-xs text-cyan-700">Our team is publishing it now</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Live */}
                  {isLive && video.link && (
                    <a 
                      href={video.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block w-full bg-gradient-to-r from-green-600 to-green-500 text-white text-center py-4 rounded-xl font-bold hover:from-green-700 hover:to-green-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-center gap-2">
                        <PlayCircle size={24} />
                        Watch Live Video
                      </div>
                    </a>
                  )}

                  {/* In Progress */}
                  {!isLive && !isClientReview && !isApproved && (
                    <div className="bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 text-center py-5 rounded-xl text-sm font-medium border-2 border-slate-200">
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <Zap size={18} className="text-indigo-500" />
                        <span className="font-bold">In Production</span>
                      </div>
                      <p className="text-xs text-slate-500">We're working on this video</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
            <div className="bg-white rounded-xl shadow-lg p-5 text-center border-2 border-green-200">
              <div className="text-3xl font-bold text-green-600">{videos.filter(v => v.status === 'live').length}</div>
              <div className="text-sm text-slate-600 mt-1 font-medium">Live</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-5 text-center border-2 border-pink-200 bg-pink-50">
              <div className="text-3xl font-bold text-pink-600">{videos.filter(v => v.status === 'client_review').length}</div>
              <div className="text-sm text-pink-700 mt-1 font-bold">For Review</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-5 text-center border-2 border-cyan-200">
              <div className="text-3xl font-bold text-cyan-600">{videos.filter(v => v.status === 'approved').length}</div>
              <div className="text-sm text-slate-600 mt-1 font-medium">Approved</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-5 text-center border-2 border-orange-200">
              <div className="text-3xl font-bold text-orange-600">{videos.filter(v => ['scripting', 'shooting', 'editing', 'internal_review'].includes(v.status)).length}</div>
              <div className="text-sm text-slate-600 mt-1 font-medium">Production</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-5 text-center border-2 border-slate-200">
              <div className="text-3xl font-bold text-slate-600">{videos.filter(v => v.status === 'idea').length}</div>
              <div className="text-sm text-slate-600 mt-1 font-medium">Upcoming</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Admin View
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">Eka</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Eka Content Dashboard</h1>
              <p className="text-xs text-slate-500">Admin Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <Bell size={22} className="text-slate-600" />
              {unreadNotifications > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors font-medium"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {/* Notifications */}
        {showNotifications && (
          <div className="mb-6 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Bell size={20} />
                Activity Log ({notifications.length})
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={clearAllNotifications}
                  className="text-white text-sm hover:bg-white/20 px-3 py-1 rounded-lg transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-white hover:bg-white/20 p-1 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-slate-400">
                  <Bell size={48} className="mx-auto mb-3 opacity-30" />
                  <p>No activity yet</p>
                </div>
              ) : (
                notifications.map(notif => (
                  <div
                    key={notif.id}
                    className="p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-indigo-600 mt-2" />
                      <div className="flex-1">
                        <p className="font-semibold text-slate-800 text-sm">{notif.videoTitle}</p>
                        <p className="text-slate-600 text-sm">{notif.message}</p>
                        <p className="text-xs text-slate-400 mt-1">
                          {new Date(notif.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-6 border border-slate-200">
          <div className="flex items-center gap-3 mb-6">
            <Video className="text-indigo-600" size={32} />
            <div className="flex-1">
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="text-3xl font-bold text-slate-800 bg-transparent border-b-2 border-transparent hover:border-slate-300 focus:border-indigo-500 focus:outline-none transition-colors w-full"
                placeholder="Client Name"
              />
              <input
                type="text"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                className="block text-lg text-slate-500 mt-1 bg-transparent border-b-2 border-transparent hover:border-slate-300 focus:border-indigo-500 focus:outline-none transition-colors w-full"
                placeholder="Project Title"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-slate-600">Campaign Progress</span>
              <span className="text-sm font-bold text-slate-800">{progress.completed} / {progress.total} Videos Live</span>
            </div>
            <div className="relative w-full h-5 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500 shadow-lg"
                style={{ width: `${progress.percentage}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold text-white drop-shadow-lg">{progress.percentage}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6 border border-slate-200">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-slate-600">
              <Filter size={18} />
              <span className="font-medium text-sm">Filter:</span>
            </div>
            {['all', 'inProgress', 'completed'].map(filter => (
              <button
                key={filter}
                onClick={() => setFilterStatus(filter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filterStatus === filter
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {filter === 'all' ? 'All Videos' : filter === 'inProgress' ? 'In Progress' : 'Completed'}
              </button>
            ))}
            <div className="flex-1" />
            {statusOptions.slice(0, 9).map(status => (
              <button
                key={status.value}
                onClick={() => setFilterStatus(status.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                  filterStatus === status.value ? status.color : 'bg-white text-slate-400 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span className="mr-1">{status.icon}</span>
                {status.label}
              </button>
            ))}
          </div>
        </div>

        {/* Admin Help */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl shadow-md p-4 mb-6 border-2 border-indigo-200">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xl">📋</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-indigo-900 mb-2">Two-Step Review Process</h3>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div className="bg-white p-3 rounded-lg border border-indigo-200">
                  <p className="font-semibold text-indigo-800 mb-2">🔍 Step 1: Internal Review</p>
                  <ol className="text-xs text-slate-700 space-y-1 list-decimal list-inside">
                    <li>Set status to "Internal Review"</li>
                    <li>Upload to Google Drive (Anyone can view)</li>
                    <li>Paste shareable link & press Enter</li>
                    <li>Manager reviews internally</li>
                  </ol>
                </div>
                <div className="bg-white p-3 rounded-lg border border-pink-200">
                  <p className="font-semibold text-pink-800 mb-2">👀 Step 2: Client Review</p>
                  <ol className="text-xs text-slate-700 space-y-1 list-decimal list-inside">
                    <li>Change to "Ready for Review"</li>
                    <li>Link auto-carries to client</li>
                    <li>Client downloads & watches</li>
                    <li>Client approves with one click!</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pipeline Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <PlayCircle size={24} />
              Content Pipeline
            </h2>
          </div>

          <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-600">
            <div className="col-span-4">Video Title</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-3">Drive Link</div>
            <div className="col-span-1">Notes</div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredVideos.map((video, index) => {
              const statusConfig = getStatusConfig(video.status);
              return (
                <div 
                  key={video.id} 
                  className="px-6 py-5 hover:bg-slate-50 transition-colors grid md:grid-cols-12 gap-4 items-start"
                >
                  <div className="col-span-12 md:col-span-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${statusConfig.gradient} text-white flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-md`}>
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 leading-tight">{video.title}</h3>
                        <p className="text-xs text-slate-500 mt-1">ID: #{video.id}</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-2">
                    <select
                      value={video.status}
                      onChange={(e) => updateVideoStatus(video.id, e.target.value)}
                      className={`w-full px-3 py-2 rounded-lg text-sm font-medium border-2 cursor-pointer transition-all hover:shadow-md ${statusConfig.color}`}
                    >
                      {statusOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.icon} {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-12 md:col-span-2">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar size={16} className="text-slate-400" />
                      <span className="text-sm font-medium">{video.date}</span>
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-3">
                    {(video.status === 'internal_review' || video.status === 'client_review') && (
                      <div className="space-y-2">
                        {video.downloadUrl ? (
                          <div>
                            <a
                              href={video.downloadUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block bg-indigo-100 border-2 border-indigo-300 text-indigo-700 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-indigo-200 transition-all text-center"
                            >
                              📥 Test Link
                            </a>
                            <button
                              onClick={() => updateDownloadUrl(video.id, '')}
                              className="w-full mt-1 text-[10px] text-red-600 hover:text-red-800 font-medium"
                            >
                              Remove
                            </button>
                          </div>
                        ) : (
                          <div>
                            <input
                              type="text"
                              placeholder="Paste Google Drive link"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && e.target.value) {
                                  updateDownloadUrl(video.id, e.target.value);
                                  e.target.value = '';
                                }
                              }}
                              className="w-full px-3 py-2 border-2 border-indigo-300 rounded-lg text-xs focus:border-indigo-500 focus:outline-none"
                            />
                            <p className="text-[10px] text-slate-500 mt-1 text-center">Press Enter</p>
                          </div>
                        )}
                        
                        {video.status === 'client_review' && !video.downloadUrl && (
                          <div className="text-[10px] text-red-600 font-bold text-center bg-red-50 py-1 rounded">
                            ⚠️ Add link!
                          </div>
                        )}
                      </div>
                    )}
                    
                    {video.status !== 'internal_review' && video.status !== 'client_review' && (
                      <div className="text-xs text-slate-400 text-center">—</div>
                    )}
                  </div>

                  <div className="col-span-12 md:col-span-1">
                    <p className="text-xs text-slate-500 italic line-clamp-2">{video.notes}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredVideos.length === 0 && (
            <div className="py-16 text-center text-slate-400">
              <Video size={48} className="mx-auto mb-3 opacity-30" />
              <p className="text-lg font-medium">No videos match this filter</p>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {statusOptions.slice(0, 4).map(status => {
            const count = videos.filter(v => v.status === status.value).length;
            return (
              <div key={status.value} className="bg-white rounded-xl shadow-md p-4 border border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{status.icon}</span>
                  <span className="text-2xl font-bold text-slate-800">{count}</span>
                </div>
                <p className="text-sm text-slate-600 mt-2 font-medium">{status.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default EkaDashboard;