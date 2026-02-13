'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

// ==================== UTILITY FUNCTIONS ====================

function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString();
}

function getCompanyLogo(name) {
  const logos = {
    'FleetZen Technologies': '🚛', 'HealthSync': '🏥', 'FarmConnect': '🌾',
    'EduTrack': '📚', 'RetailOS': '🛍️', 'Chikankari Exports India': '🧵',
  };
  return logos[name] || '🏢';
}

// ==================== MAIN APP ====================

export default function CommunityPage() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState('directory');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [selectedVenture, setSelectedVenture] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showPostAskModal, setShowPostAskModal] = useState(false);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(data => {
        if (data.user) setUser(data.user);
        else router.push('/login');
      })
      .catch(() => router.push('/login'))
      .finally(() => setLoading(false));
  }, [router]);

  const handleSignOut = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white font-bold text-3xl">L</span>
          </div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center cursor-pointer" onClick={() => setCurrentPage('directory')}>
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">Liftoff.ai</h1>
                <p className="text-xs text-gray-500">Startup Community Platform</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => setCurrentPage('dashboard')} className="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                My Dashboard
              </button>
              <button onClick={() => setShowPostAskModal(true)} className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all">
                Post an Ask
              </button>
              <div className="relative group">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold cursor-pointer hover:shadow-lg transition-all">
                  {user.initials}
                </div>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div className="p-2">
                    <button onClick={() => setCurrentPage('profile')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">My Profile</button>
                    <div className="my-1 border-t border-gray-200"></div>
                    <button onClick={handleSignOut} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg">Sign Out</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen sticky top-16 flex-shrink-0">
          <nav className="p-4 space-y-2">
            {[
              { icon: '🏢', label: 'Venture Directory', page: 'directory' },
              { icon: '💬', label: 'Community Feed', page: 'feed' },
              { icon: '🔥', label: 'Popular Asks', page: 'popular' },
              { icon: '🤝', label: 'My Connections', page: 'connections' },
              { icon: '📊', label: 'Dashboard', page: 'dashboard' },
              { icon: '📅', label: 'Sessions', page: 'sessions' },
            ].map(item => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  currentPage === item.page ? 'sidebar-active' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
            <div className="my-4 border-t border-gray-200"></div>
            <button onClick={() => setCurrentPage('profile')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${currentPage === 'profile' ? 'sidebar-active' : 'text-gray-700 hover:bg-gray-100'}`}>
              <span className="text-lg">👤</span><span className="text-sm">My Profile</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 min-w-0">
          {currentPage === 'directory' && <VentureDirectory onSelectVenture={setSelectedVenture} />}
          {currentPage === 'feed' && <CommunityFeed onSelectPost={setSelectedPost} onPostAsk={() => setShowPostAskModal(true)} />}
          {currentPage === 'popular' && <PopularAsks onSelectPost={setSelectedPost} />}
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'connections' && <Connections />}
          {currentPage === 'sessions' && <Sessions />}
          {currentPage === 'profile' && <ProfilePage user={user} />}
        </main>
      </div>

      {/* Modals */}
      {selectedVenture && <VentureModal venture={selectedVenture} onClose={() => setSelectedVenture(null)} />}
      {selectedPost && <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />}
      {showPostAskModal && <PostAskModal onClose={() => setShowPostAskModal(false)} />}
    </div>
  );
}

// ==================== VENTURE DIRECTORY ====================

function VentureDirectory({ onSelectVenture }) {
  const [ventures, setVentures] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchVentures = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (filterCategory !== 'all') params.set('category', filterCategory);
    const res = await fetch(`/api/ventures?${params}`);
    const data = await res.json();
    setVentures(data.ventures || []);
    setLoading(false);
  }, [searchTerm, filterCategory]);

  useEffect(() => {
    const timer = setTimeout(fetchVentures, 300);
    return () => clearTimeout(timer);
  }, [fetchVentures]);

  return (
    <div className="animate-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Venture Directory</h1>
        <p className="text-gray-600">Discover and connect with fellow entrepreneurs</p>
      </div>
      <div className="bg-white rounded-xl p-6 card-shadow mb-6">
        <div className="flex gap-4">
          <input type="text" placeholder="Search ventures..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
            <option value="all">All Categories</option>
            <option value="B2B SaaS">B2B SaaS</option>
            <option value="HealthTech">HealthTech</option>
            <option value="AgriTech">AgriTech</option>
            <option value="EdTech">EdTech</option>
            <option value="Retail Tech">Retail Tech</option>
            <option value="Manufacturing">Manufacturing</option>
          </select>
        </div>
      </div>
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading ventures...</div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {ventures.map(venture => (
            <div key={venture.id} onClick={() => onSelectVenture(venture)} className="bg-white rounded-xl p-6 card-shadow card-hover cursor-pointer">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center text-3xl flex-shrink-0 border-2 border-purple-200">
                  {getCompanyLogo(venture.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold mb-2">{venture.name}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{venture.tagline}</p>
                  <div className="flex flex-wrap gap-2">
                    {venture.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="badge badge-primary">#{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-2 pt-4 border-t border-gray-100">
                <div>
                  <div className="text-xs font-semibold text-gray-700 mb-1">Location</div>
                  <div className="text-sm text-gray-600">{venture.hq} - {venture.regions}</div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-700 mb-1">Exploring Partnerships In</div>
                  <div className="text-sm text-gray-600 line-clamp-1">{venture.seeking.slice(0, 2).join(', ')}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ==================== COMMUNITY FEED ====================

function CommunityFeed({ onSelectPost, onPostAsk }) {
  const [posts, setPosts] = useState([]);
  const [filterCategory, setFilterCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filterCategory !== 'all') params.set('category', filterCategory);
    fetch(`/api/posts?${params}`)
      .then(r => r.json())
      .then(data => setPosts(data.posts || []))
      .finally(() => setLoading(false));
  }, [filterCategory]);

  const categories = ['all', 'Sales/GTM', 'Funding', 'Hiring/Team', 'Product/Tech', 'Regulatory/Legal', 'Operations', 'Partnerships'];

  return (
    <div className="animate-in">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Community Feed</h1>
          <p className="text-gray-600">Ask questions, share insights, help fellow founders</p>
        </div>
        <button onClick={onPostAsk} className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
          + New Ask
        </button>
      </div>
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              filterCategory === cat ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading posts...</div>
      ) : (
        <div className="space-y-4">
          {posts.map(post => (
            <div key={post.id} onClick={() => onSelectPost(post)} className="bg-white rounded-xl p-6 card-shadow ask-card cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {post.authorAvatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="font-semibold">{post.author?.name}</span>
                    <span className="text-gray-400">-</span>
                    <span className="text-sm text-gray-500">{post.authorCompany}</span>
                    <span className="text-gray-400">-</span>
                    <span className="text-sm text-gray-500">{timeAgo(post.createdAt)}</span>
                    {post.isResolved && <span className="badge badge-success ml-auto">Resolved</span>}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{post.title}</h3>
                  <p className="text-gray-700 mb-4">{post.content}</p>
                  <div className="flex items-center gap-4 mb-4 flex-wrap">
                    <span className="badge badge-info">{post.category}</span>
                    {post.tags.map(tag => (
                      <span key={tag} className="text-xs text-gray-500">#{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <span className="flex items-center gap-2">👍 {post.likes} likes</span>
                    <span className="flex items-center gap-2">💬 {post.repliesCount || 0} replies</span>
                    <span className="flex items-center gap-2">🏆 {post.awards} awards</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ==================== POPULAR ASKS ====================

function PopularAsks({ onSelectPost }) {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryPosts, setCategoryPosts] = useState([]);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(r => r.json())
      .then(data => setCategories(data.categories || []));
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      fetch(`/api/posts?category=${selectedCategory}&sort=popular`)
        .then(r => r.json())
        .then(data => setCategoryPosts(data.posts || []));
    }
  }, [selectedCategory]);

  return (
    <div className="animate-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Popular Asks</h1>
        <p className="text-gray-600">Most discussed topics across categories</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {categories.map(cat => (
          <div key={cat.name} onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)} className="bg-white rounded-xl p-6 card-shadow card-hover cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">{cat.name}</h3>
              <div className={`w-12 h-12 rounded-full ${cat.color} bg-opacity-20 flex items-center justify-center`}>
                <span className="font-bold text-lg">{cat.count}</span>
              </div>
            </div>
            <div className="text-sm text-gray-600">{cat.count} total asks</div>
          </div>
        ))}
      </div>
      {selectedCategory && (
        <div className="bg-white rounded-xl p-8 card-shadow animate-in">
          <h2 className="text-2xl font-bold mb-6">{selectedCategory} - Top Questions</h2>
          <div className="space-y-4">
            {categoryPosts.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No posts in this category yet. Be the first to ask!</p>
            ) : (
              categoryPosts.map((post, idx) => (
                <div key={post.id} className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold mb-1">{post.title}</h4>
                    <div className="text-sm text-gray-500">{post.likes} upvotes</div>
                  </div>
                  <button onClick={() => onSelectPost(post)} className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700 flex-shrink-0">
                    View Thread
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ==================== DASHBOARD ====================

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(r => r.json())
      .then(setData);
  }, []);

  if (!data) return <div className="text-center py-12 text-gray-500">Loading dashboard...</div>;

  const { stats, activities, upcomingSessions } = data;

  return (
    <div className="animate-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Dashboard</h1>
        <p className="text-gray-600">Track your community engagement and impact</p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Asks Posted', value: stats.totalAsks, icon: '💬', color: 'purple', change: '↑ 12%' },
          { label: 'Active Connections', value: stats.activeConnections, icon: '🤝', color: 'blue', change: '+5 new' },
          { label: 'Sessions Completed', value: stats.completedSessions, icon: '✓', color: 'green', change: `⭐ ${stats.averageRating}` },
          { label: 'Reputation Score', value: stats.reputationScore, icon: '🏆', color: 'orange', change: 'Top 10%' },
        ].map(metric => (
          <div key={metric.label} className={`stat-card border-l-4 border-${metric.color}-500`}>
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm text-gray-600">{metric.label}</div>
              <div className={`w-10 h-10 rounded-full bg-${metric.color}-100 flex items-center justify-center`}>
                <span className="text-xl">{metric.icon}</span>
              </div>
            </div>
            <div className={`text-3xl font-bold text-${metric.color}-600 mb-2`}>{metric.value}</div>
            <div className="text-xs text-gray-500">{metric.change}</div>
          </div>
        ))}
      </div>

      {/* Performance + Categories */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="text-lg font-bold mb-6">Your Ask Performance</h3>
          <div className="space-y-4">
            {[
              { label: 'Response Rate', value: stats.responseRate, avg: '72%', color: 'from-purple-500 to-indigo-500' },
              { label: 'Ask → Session Conversion', value: stats.conversionRate, avg: '54%', color: 'from-green-500 to-emerald-500' },
              { label: 'Helpfulness Rating', value: '4.8/5.0', avg: 'Based on peer feedback', color: 'from-yellow-500 to-orange-500', width: '96%' },
            ].map(item => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">{item.label}</span>
                  <span className="font-bold">{item.value}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className={`bg-gradient-to-r ${item.color} h-3 rounded-full`} style={{ width: item.width || item.value }}></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">{item.avg.startsWith('Based') ? item.avg : `Community average: ${item.avg}`}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 card-shadow">
          <h3 className="text-lg font-bold mb-6">Asks by Category</h3>
          <div className="space-y-3">
            {[
              { label: 'Sales/GTM', count: 12, color: 'bg-blue-500' },
              { label: 'Hiring/Team', count: 9, color: 'bg-purple-500' },
              { label: 'Product/Tech', count: 8, color: 'bg-green-500' },
              { label: 'Funding', count: 6, color: 'bg-yellow-500' },
              { label: 'Operations', count: 4, color: 'bg-orange-500' },
              { label: 'Regulatory/Legal', count: 3, color: 'bg-red-500' },
            ].map(cat => (
              <div key={cat.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700">{cat.label}</span>
                  <span className="text-sm font-semibold text-gray-900">{cat.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className={`${cat.color} h-2 rounded-full`} style={{ width: `${(cat.count / 42) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-8 card-shadow mb-8">
        <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {activities.map((activity, idx) => (
            <div key={idx} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">{activity.icon}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold">{activity.title}</h4>
                  {activity.badge && <span className="badge badge-primary text-xs">{activity.badge}</span>}
                </div>
                <p className="text-sm text-gray-600 mb-1">{activity.description}</p>
                <span className="text-xs text-gray-500">{timeAgo(activity.createdAt)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Sessions */}
      <div className="bg-white rounded-xl p-8 card-shadow">
        <h3 className="text-xl font-bold mb-6">Upcoming Sessions</h3>
        <div className="space-y-4">
          {upcomingSessions.map(session => (
            <div key={session.id} className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                {session.withUser?.initials || '??'}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">{session.title}</h4>
                <div className="text-sm text-gray-600">
                  With {session.withUser?.name} - {session.date} at {session.time}
                </div>
              </div>
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700">Join</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== CONNECTIONS ====================

function Connections() {
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/connections')
      .then(r => r.json())
      .then(data => setConnections(data.connections || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Connections</h1>
        <p className="text-gray-600">Manage your network and collaborations</p>
      </div>
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading connections...</div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {connections.map(conn => (
            <div key={conn.id} className="bg-white rounded-xl p-6 card-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                  {conn.user.initials}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{conn.user.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{conn.user.company}</p>
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`badge ${conn.status === 'connected' ? 'badge-success' : 'badge-warning'}`}>
                      {conn.status === 'connected' ? 'Connected' : 'Pending'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-4">{timeAgo(conn.updatedAt)}</p>
                  <button className="w-full py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700">Message</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ==================== SESSIONS ====================

function Sessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/sessions')
      .then(r => r.json())
      .then(data => setSessions(data.sessions || []))
      .finally(() => setLoading(false));
  }, []);

  const upcoming = sessions.filter(s => s.status === 'upcoming');
  const completed = sessions.filter(s => s.status === 'completed');

  return (
    <div className="animate-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Sessions</h1>
        <p className="text-gray-600">Upcoming and past mentoring sessions</p>
      </div>
      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading sessions...</div>
      ) : (
        <>
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-4">Upcoming Sessions</h2>
            <div className="space-y-4">
              {upcoming.length === 0 ? (
                <div className="text-gray-500 text-center py-8">No upcoming sessions</div>
              ) : (
                upcoming.map(session => (
                  <div key={session.id} className="bg-white rounded-xl p-6 card-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2">{session.title}</h3>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>With: {session.withUser?.name}</div>
                          <div>{session.date} at {session.time}</div>
                          <div>{session.duration}</div>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-semibold hover:bg-purple-700">Join Session</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-4">Past Sessions</h2>
            <div className="space-y-4">
              {completed.length === 0 ? (
                <div className="text-gray-500 text-center py-8">No past sessions</div>
              ) : (
                completed.map(session => (
                  <div key={session.id} className="bg-white rounded-xl p-6 card-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2">{session.title}</h3>
                        <div className="space-y-1 text-sm text-gray-600">
                          <div>With: {session.withUser?.name}</div>
                          <div>{session.date} at {session.time}</div>
                          <div>{session.duration}</div>
                          {session.rating && <div>Rating: {'⭐'.repeat(session.rating)}</div>}
                        </div>
                      </div>
                      <span className="badge badge-success">Completed</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ==================== PROFILE PAGE ====================

function ProfilePage({ user }) {
  const venture = user.venture;

  if (!venture) {
    return (
      <div className="animate-in text-center py-12">
        <h1 className="text-3xl font-bold mb-4">My Profile</h1>
        <p className="text-gray-600">No venture profile found. Please complete onboarding.</p>
      </div>
    );
  }

  const tags = typeof venture.tags === 'string' ? JSON.parse(venture.tags) : (venture.tags || []);
  const seeking = typeof venture.seeking === 'string' ? JSON.parse(venture.seeking) : (venture.seeking || []);
  const offering = typeof venture.offering === 'string' ? JSON.parse(venture.offering) : (venture.offering || []);
  const keyMetrics = typeof venture.keyMetrics === 'string' ? JSON.parse(venture.keyMetrics) : (venture.keyMetrics || null);

  return (
    <div className="animate-in">
      {/* Profile Header */}
      <div className="bg-white rounded-xl overflow-hidden card-shadow mb-8">
        <div className="h-32 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600"></div>
        <div className="px-8 pb-8">
          <div className="flex items-start gap-6 -mt-16">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-5xl border-4 border-white shadow-lg flex-shrink-0">
              {user.initials}
            </div>
            <div className="flex-1 mt-20">
              <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
              <p className="text-lg text-gray-600 mb-2">{user.title} at {venture.name}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="badge badge-primary">{venture.hq}</span>
                <span className="badge badge-success">{venture.stage}</span>
                <span className="badge badge-info">{venture.category}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="space-y-8">
          <div className="bg-white rounded-xl p-6 card-shadow">
            <h3 className="font-bold text-lg mb-4">About</h3>
            <p className="text-gray-700 leading-relaxed mb-4">{user.bio}</p>
            <div className="space-y-3">
              {user.email && <div className="flex items-center gap-3"><span className="text-gray-400">📧</span><span className="text-sm text-gray-600">{user.email}</span></div>}
              {user.linkedin && <div className="flex items-center gap-3"><span className="text-gray-400">🔗</span><span className="text-sm text-purple-600">{user.linkedin}</span></div>}
              {user.phone && <div className="flex items-center gap-3"><span className="text-gray-400">📞</span><span className="text-sm text-gray-600">{user.phone}</span></div>}
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 card-shadow">
            <h3 className="font-bold text-lg mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-semibold">#{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2 space-y-8">
          <div className="bg-white rounded-xl p-8 card-shadow">
            <h2 className="text-2xl font-bold mb-6">My Venture - {venture.name}</h2>
            <p className="text-gray-700 text-lg mb-6">{venture.tagline}</p>

            <div className="grid grid-cols-4 gap-4 mb-8">
              {[
                { label: 'ARR', value: venture.arr || 'N/A', color: 'purple' },
                { label: 'Customers', value: venture.customers, color: 'blue' },
                { label: 'Retention', value: venture.retention || 'N/A', color: 'green' },
                { label: 'Team Size', value: venture.teamSize, color: 'orange' },
              ].map(m => (
                <div key={m.label} className={`text-center p-4 bg-${m.color}-50 rounded-lg`}>
                  <div className={`text-2xl font-bold text-${m.color}-600 mb-1`}>{m.value}</div>
                  <div className="text-xs text-gray-600">{m.label}</div>
                </div>
              ))}
            </div>

            {venture.problemSolved && (
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-3">Problem We Solve</h3>
                <p className="text-gray-700 leading-relaxed">{venture.problemSolved}</p>
              </div>
            )}
            {venture.solution && (
              <div className="mb-6">
                <h3 className="font-bold text-lg mb-3">Our Solution</h3>
                <p className="text-gray-700 leading-relaxed">{venture.solution}</p>
              </div>
            )}

            {keyMetrics && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-600 mb-3">Key Metrics</h4>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(keyMetrics).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center">
                      <span className="text-gray-700 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-semibold text-purple-600">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {seeking.length > 0 && (
            <div className="bg-white rounded-xl p-8 card-shadow">
              <h2 className="text-2xl font-bold mb-6">What I&apos;m Looking For</h2>
              <div className="space-y-4">
                {seeking.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold flex-shrink-0">{idx + 1}</div>
                    <p className="text-gray-800 font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {offering.length > 0 && (
            <div className="bg-white rounded-xl p-8 card-shadow">
              <h2 className="text-2xl font-bold mb-6">What I Can Help Others With</h2>
              <div className="space-y-4">
                {offering.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold flex-shrink-0">✓</div>
                    <p className="text-gray-800 font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Team */}
          <div className="bg-white rounded-xl p-8 card-shadow">
            <h2 className="text-2xl font-bold mb-6">Team</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl">
                  {venture.founder?.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-bold">{venture.founder}</div>
                  <div className="text-sm text-gray-600">Founder</div>
                </div>
              </div>
              {venture.cofounder && (
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-xl">
                    {venture.cofounder.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-bold">{venture.cofounder}</div>
                    <div className="text-sm text-gray-600">Co-Founder</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== VENTURE MODAL ====================

function VentureModal({ venture, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="profile-header p-8 border-b border-gray-200">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-3xl flex-shrink-0">
              {venture.name.substring(0, 2)}
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">{venture.name}</h2>
              <p className="text-gray-600 text-lg mb-4">{venture.tagline}</p>
              <div className="flex flex-wrap gap-2">
                {venture.tags.map(tag => <span key={tag} className="badge badge-primary">#{tag}</span>)}
              </div>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">✕</button>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-4 gap-6">
            {[
              { label: 'ARR', value: venture.arr || 'N/A' },
              { label: 'Customers', value: venture.customers },
              { label: 'Retention', value: venture.retention || 'N/A' },
              { label: 'Team Size', value: venture.teamSize },
            ].map(m => (
              <div key={m.label} className="text-center p-4 bg-white rounded-xl border border-gray-200">
                <div className="text-sm text-gray-500 mb-1">{m.label}</div>
                <div className="text-2xl font-bold text-purple-600">{m.value}</div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">About</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: '📍', label: 'Headquarters', value: venture.hq },
                { icon: '🌍', label: 'Operating Regions', value: venture.regions },
                { icon: '🏢', label: 'Category', value: venture.category },
                { icon: '📅', label: 'Founded', value: venture.founded },
                { icon: '📊', label: 'Stage', value: venture.stage },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">{item.label}</div>
                    <div className="font-semibold">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Team</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  {venture.founder?.split(' ').map(n => n[0]).join('')}
                </div>
                <div><div className="font-semibold">{venture.founder}</div><div className="text-sm text-gray-600">CEO & Founder</div></div>
              </div>
              {venture.cofounder && (
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {venture.cofounder.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div><div className="font-semibold">{venture.cofounder}</div><div className="text-sm text-gray-600">Co-Founder</div></div>
                </div>
              )}
            </div>
          </div>

          {venture.seeking.length > 0 && (
            <div>
              <h3 className="text-xl font-bold mb-4">Seeking Help With</h3>
              <div className="space-y-2">
                {venture.seeking.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <span className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-bold">{idx + 1}</span>
                    <span className="text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {venture.offering.length > 0 && (
            <div>
              <h3 className="text-xl font-bold mb-4">Can Help Others With</h3>
              <div className="space-y-2">
                {venture.offering.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                    <span className="w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-bold">✓</span>
                    <span className="text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <button className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
              Connect & Collaborate
            </button>
            <button className="px-8 py-4 border-2 border-purple-600 text-purple-600 rounded-xl font-semibold hover:bg-purple-50 transition-all">
              Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== POST MODAL ====================

function PostModal({ post, onClose }) {
  const [replies, setReplies] = useState([]);
  const [replyText, setReplyText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/posts/${post.id}`)
      .then(r => r.json())
      .then(data => {
        if (data.post?.replies) setReplies(data.post.replies);
      })
      .finally(() => setLoading(false));
  }, [post.id]);

  const handlePostReply = async () => {
    if (!replyText.trim()) return;
    const res = await fetch(`/api/posts/${post.id}/replies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: replyText }),
    });
    if (res.ok) {
      const data = await res.json();
      setReplies(prev => [...prev, { ...data.reply, children: [] }]);
      setReplyText('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-8 border-b border-gray-200 flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                {post.authorAvatar || post.author?.initials || '??'}
              </div>
              <div>
                <div className="font-semibold">{post.author?.name}</div>
                <div className="text-sm text-gray-500">{post.authorCompany} - {timeAgo(post.createdAt)}</div>
              </div>
              {post.isResolved && <span className="badge badge-success ml-auto">Resolved</span>}
            </div>
            <h2 className="text-2xl font-bold mb-4">{post.title}</h2>
            <p className="text-gray-700 mb-4">{post.content}</p>
            <div className="flex items-center gap-3">
              <span className="badge badge-info">{post.category}</span>
              {(post.tags || []).map(tag => <span key={tag} className="text-sm text-gray-500">#{tag}</span>)}
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl ml-4">✕</button>
        </div>

        <div className="p-8">
          <div className="mb-8">
            <textarea
              placeholder="Share your insights or advice..."
              value={replyText}
              onChange={e => setReplyText(e.target.value)}
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            ></textarea>
            <button onClick={handlePostReply} className="px-6 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700">
              Post Reply
            </button>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-lg">{replies.length} Replies</h3>
            {loading ? (
              <div className="text-gray-500">Loading replies...</div>
            ) : (
              replies.map(reply => (
                <div key={reply.id}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                      {reply.author?.initials || '??'}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">{reply.author?.name}</span>
                        <span className="text-gray-400">-</span>
                        <span className="text-sm text-gray-500">{reply.author?.venture?.name}</span>
                        <span className="text-gray-400">-</span>
                        <span className="text-sm text-gray-500">{timeAgo(reply.createdAt)}</span>
                      </div>
                      <p className="text-gray-700 mb-3">{reply.content}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-600">👍 {reply.likes}</span>
                        {reply.awards > 0 && <span className="text-yellow-600">🏆 {reply.awards}</span>}
                      </div>

                      {reply.children && reply.children.length > 0 && (
                        <div className="reply-thread mt-4">
                          {reply.children.map(child => (
                            <div key={child.id} className="flex items-start gap-3 mb-4">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                                {child.author?.initials || '??'}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-semibold text-sm">{child.author?.name}</span>
                                  <span className="text-xs text-gray-500">{timeAgo(child.createdAt)}</span>
                                </div>
                                <p className="text-sm text-gray-700 mb-2">{child.content}</p>
                                <span className="text-xs text-gray-600">👍 {child.likes}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== POST ASK MODAL ====================

function PostAskModal({ onClose }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title || !content || !category) {
      alert('Please fill in all required fields');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, category, tags }),
      });
      if (res.ok) {
        onClose();
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to create post');
      }
    } catch {
      alert('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-in" onClick={e => e.stopPropagation()}>
        <div className="p-8 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Post Your Ask</h2>
              <p className="text-gray-600">Be specific and action-oriented for best responses</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">✕</button>
          </div>
        </div>

        <div className="p-8 space-y-6">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">Tips for Great Asks</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>- Be specific about what you need help with</li>
              <li>- Provide context about your situation</li>
              <li>- Ask actionable questions that can be answered</li>
              <li>- Use relevant tags to reach the right people</li>
            </ul>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Ask Title <span className="text-red-500">*</span></label>
            <input type="text" placeholder="e.g., How to structure commission for B2B sales reps?" value={title} onChange={e => setTitle(e.target.value)} maxLength={150} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <div className="text-xs text-gray-500 mt-1 text-right">{title.length}/150</div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Category <span className="text-red-500">*</span></label>
            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option value="">Select a category</option>
              <option value="Sales/GTM">Sales/GTM</option>
              <option value="Funding">Funding</option>
              <option value="Hiring/Team">Hiring/Team</option>
              <option value="Product/Tech">Product/Tech</option>
              <option value="Regulatory/Legal">Regulatory/Legal</option>
              <option value="Operations">Operations</option>
              <option value="Partnerships">Partnerships</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Describe Your Ask <span className="text-red-500">*</span></label>
            <textarea placeholder="Provide context about your situation..." value={content} onChange={e => setContent(e.target.value)} rows="6" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700">Tags (optional)</label>
            <input type="text" placeholder="e.g., B2B, SaaS, Enterprise" value={tags} onChange={e => setTags(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
            <div className="text-xs text-gray-500 mt-1">Separate tags with commas</div>
          </div>

          <div className="flex gap-3 pt-4">
            <button onClick={handleSubmit} disabled={loading} className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50">
              {loading ? 'Posting...' : 'Post Ask to Community'}
            </button>
            <button onClick={onClose} className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
