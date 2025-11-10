import React, { useState, useEffect } from 'react';
import { 
  Users, 
  MessageCircle, 
  Heart, 
  Share2, 
  Send, 
  Plus, 
  Search, 
  Filter,
  Trophy,
  Star,
  Calendar,
  MapPin,
  Camera,
  Video,
  Smile,
  MoreHorizontal,
  CheckCircle,
  UserPlus,
  Bell,
  Users2,
  BookOpen,
  Award,
  Settings,
  HelpCircle
} from 'lucide-react';

// Mock data for social features
const SOCIAL_DATA = {
  user: {
    id: 1,
    name: "LALAI",
    avatar: "🦁",
    level: 5,
    points: 1240,
    online: true
  },
  feed: [
    {
      id: 1,
      user: {
        name: "Amani Omondi",
        avatar: "🐘",
        level: 4,
        points: 890
      },
      type: "achievement",
      content: "Just earned the 'Geography Expert' badge! 🌍",
      timestamp: "2 hours ago",
      likes: 12,
      comments: 3,
      shares: 1,
      liked: false,
      image: null
    },
    {
      id: 2,
      user: {
        name: "Zawadi Akinyi",
        avatar: "🦒",
        level: 7,
        points: 2100
      },
      type: "lesson_completed",
      content: "Completed the 'Lion Safari Tour' lesson! Learned so much about wildlife conservation. 🦁",
      timestamp: "4 hours ago",
      likes: 24,
      comments: 8,
      shares: 2,
      liked: true,
      image: "safari_thumbnail"
    },
    {
      id: 3,
      user: {
        name: "Kofi Mensah",
        avatar: "🐆",
        level: 3,
        points: 450
      },
      type: "question",
      content: "Can anyone help me with the math problem about savannah animal populations? 🧮",
      timestamp: "1 day ago",
      likes: 5,
      comments: 12,
      shares: 0,
      liked: false,
      image: null
    }
  ],
  studyGroups: [
    {
      id: 1,
      name: "Math Champions",
      description: "Solving problems together",
      members: 15,
      online: 8,
      avatar: "🧮",
      color: "from-blue-100 to-blue-200",
      recentActivity: "2 hours ago"
    },
    {
      id: 2,
      name: "Science Explorers",
      description: "Discovering the world through experiments",
      members: 23,
      online: 12,
      avatar: "🔬",
      color: "from-green-100 to-green-200",
      recentActivity: "30 minutes ago"
    },
    {
      id: 3,
      name: "Kenya Discovery Club",
      description: "Learning about our heritage",
      members: 45,
      online: 18,
      avatar: "🌍",
      color: "from-orange-100 to-orange-200",
      recentActivity: "Just now"
    }
  ],
  friends: [
    {
      id: 1,
      name: "Amani Omondi",
      avatar: "🐘",
      level: 4,
      points: 890,
      online: true,
      mutualFriends: 3,
      studying: "Math Safari"
    },
    {
      id: 2,
      name: "Zawadi Akinyi",
      avatar: "🦒",
      level: 7,
      points: 2100,
      online: false,
      mutualFriends: 5,
      studying: "Science Adventures"
    },
    {
      id: 3,
      name: "Kofi Mensah",
      avatar: "🐆",
      level: 3,
      points: 450,
      online: true,
      mutualFriends: 2,
      studying: "Kenya Discovery"
    }
  ],
  events: [
    {
      id: 1,
      title: "Virtual Safari Tour",
      type: "live_lesson",
      date: "2024-01-20T15:00:00",
      host: "Dr. Sarah Mwangi",
      attendees: 23,
      maxAttendees: 30,
      image: "🦁"
    },
    {
      id: 2,
      title: "Math Study Session",
      type: "study_group",
      date: "2024-01-22T17:00:00",
      host: "Math Champions",
      attendees: 8,
      maxAttendees: 15,
      image: "🧮"
    },
    {
      id: 3,
      title: "Science Fair Prep",
      type: "collaboration",
      date: "2024-01-25T14:00:00",
      host: "Science Explorers",
      attendees: 12,
      maxAttendees: 20,
      image: "🔬"
    }
  ]
};

const SocialHub = () => {
  const [socialData, setSocialData] = useState(SOCIAL_DATA);
  const [activeTab, setActiveTab] = useState('feed');
  const [newPost, setNewPost] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState(null);

  const createPost = () => {
    if (!newPost.trim()) return;

    const post = {
      id: Date.now(),
      user: socialData.user,
      type: "post",
      content: newPost,
      timestamp: "Just now",
      likes: 0,
      comments: 0,
      shares: 0,
      liked: false,
      image: null
    };

    setSocialData(prev => ({
      ...prev,
      feed: [post, ...prev.feed]
    }));

    setNewPost('');
    setShowCreateModal(false);
  };

  const toggleLike = (postId) => {
    setSocialData(prev => ({
      ...prev,
      feed: prev.feed.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1
            }
          : post
      )
    }));
  };

  const joinStudyGroup = (groupId) => {
    setSocialData(prev => ({
      ...prev,
      studyGroups: prev.studyGroups.map(group =>
        group.id === groupId
          ? { ...group, members: group.members + 1, online: group.online + 1 }
          : group
      )
    }));
  };

  const Post = ({ post }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] rounded-full flex items-center justify-center text-lg">
            {post.user.avatar}
          </div>
          <div>
            <div className="font-semibold text-gray-900">{post.user.name}</div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Level {post.user.level}</span>
              <span>•</span>
              <span>{post.timestamp}</span>
            </div>
          </div>
        </div>
        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="mb-4">
        <p className="text-gray-800">{post.content}</p>
        {post.image && (
          <div className="mt-3 bg-gray-100 rounded-lg w-full h-48 flex items-center justify-center">
            <div className="text-gray-400">Image: {post.image}</div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => toggleLike(post.id)}
            className={`flex items-center gap-2 transition-colors ${
              post.liked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
            }`}
          >
            <Heart className={`w-5 h-5 ${post.liked ? 'fill-current' : ''}`} />
            <span>{post.likes}</span>
          </button>
          
          <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span>{post.comments}</span>
          </button>
          
          <button className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors">
            <Share2 className="w-5 h-5" />
            <span>{post.shares}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {post.type === 'achievement' && (
            <span className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
              <Award className="w-3 h-3" />
              Achievement
            </span>
          )}
          {post.type === 'lesson_completed' && (
            <span className="flex items-center gap-1 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
              <CheckCircle className="w-3 h-3" />
              Lesson Completed
            </span>
          )}
          {post.type === 'question' && (
            <span className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
              <HelpCircle className="w-3 h-3" />
              Question
            </span>
          )}
        </div>
      </div>
    </div>
  );

  const StudyGroupCard = ({ group }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${group.color} flex items-center justify-center text-xl`}>
            {group.avatar}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{group.name}</h3>
            <p className="text-sm text-gray-600">{group.description}</p>
          </div>
        </div>
        <button 
          onClick={() => joinStudyGroup(group.id)}
          className="flex items-center gap-1 bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] px-3 py-1 rounded-lg text-sm font-semibold transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          Join
        </button>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-4">
          <span>{group.members} members</span>
          <span className="flex items-center gap-1 text-green-600">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            {group.online} online
          </span>
        </div>
        <span>{group.recentActivity}</span>
      </div>

      <div className="flex -space-x-2 mb-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white"></div>
        ))}
        {group.members > 5 && (
          <div className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center text-xs text-gray-600">
            +{group.members - 5}
          </div>
        )}
      </div>
    </div>
  );

  const EventCard = ({ event }) => {
    const eventDate = new Date(event.date);
    const now = new Date();
    const isUpcoming = eventDate > now;

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-12 h-12 bg-[#FFE6D0] rounded-lg flex items-center justify-center text-xl">
            {event.image}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{event.title}</h3>
            <p className="text-sm text-gray-600">Hosted by {event.host}</p>
          </div>
        </div>

        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {eventDate.toLocaleDateString()} at {eventDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            {event.attendees}/{event.maxAttendees} attending
          </div>
        </div>

        <div className="flex gap-2">
          <button className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${
            isUpcoming 
              ? 'bg-[#FFD36E] text-[#5b3b1e] hover:bg-[#FFC94D]' 
              : 'bg-gray-100 text-gray-500 cursor-not-allowed'
          }`}>
            {isUpcoming ? 'Join Event' : 'Event Ended'}
          </button>
          <button className="p-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
            <Bell className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="text-xl font-bold bg-gradient-to-r from-[#A64F1F] to-[#6E2C05] bg-clip-text text-transparent">
                YAHVENTECH school Social
              </div>
            </div>
            
            <nav className="hidden md:flex gap-1">
              {['feed', 'groups', 'friends', 'events', 'messages'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg capitalize text-sm font-medium transition-colors ${
                    activeTab === tab
                      ? "bg-[#FFD36E] text-[#5b3b1e]"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowCreateModal(true)}
                className="flex items-center gap-2 bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Create Post
              </button>
              
              <div className="flex items-center gap-3 bg-[#FFE6D0] rounded-lg px-3 py-2">
                <div className="w-8 h-8 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] rounded-full flex items-center justify-center text-sm font-bold">
                  {socialData.user.avatar}
                </div>
                <div className="hidden sm:block">
                  <div className="text-sm font-semibold text-[#8C4D26]">{socialData.user.name}</div>
                  <div className="text-xs text-[#A64F1F]">Level {socialData.user.level}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* User Profile Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                  {socialData.user.avatar}
                </div>
                <h2 className="font-bold text-gray-900">{socialData.user.name}</h2>
                <p className="text-sm text-gray-600 mb-4">Level {socialData.user.level} Explorer</p>
                
                <div className="flex justify-between text-sm mb-4">
                  <div className="text-center">
                    <div className="font-semibold text-[#6E2C05]">{socialData.user.points}</div>
                    <div className="text-gray-500">Points</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-[#6E2C05]">{socialData.friends.length}</div>
                    <div className="text-gray-500">Friends</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-[#6E2C05]">3</div>
                    <div className="text-gray-500">Groups</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-[#FFE6D0] hover:bg-[#FFD9B3] text-[#8C4D26] font-semibold py-2 rounded-lg transition-colors text-sm">
                    Edit Profile
                  </button>
                  <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Online Friends */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Online Friends
              </h3>
              
              <div className="space-y-3">
                {socialData.friends.filter(f => f.online).map(friend => (
                  <div key={friend.id} className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        {friend.avatar}
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm text-gray-900">{friend.name}</div>
                      <div className="text-xs text-gray-500">Studying {friend.studying}</div>
                    </div>
                    <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                      <MessageCircle className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                
                {socialData.friends.filter(f => f.online).length === 0 && (
                  <div className="text-center text-gray-500 py-4">
                    <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No friends online</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Feed */}
            {activeTab === 'feed' && (
              <div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] rounded-full flex items-center justify-center text-lg">
                      {socialData.user.avatar}
                    </div>
                    <button 
                      onClick={() => setShowCreateModal(true)}
                      className="flex-1 text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-gray-500"
                    >
                      Share what you're learning...
                    </button>
                  </div>
                  
                  <div className="flex justify-between">
                    <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors">
                      <Camera className="w-5 h-5" />
                      Photo
                    </button>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors">
                      <Video className="w-5 h-5" />
                      Video
                    </button>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors">
                      <BookOpen className="w-5 h-5" />
                      Lesson
                    </button>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors">
                      <Award className="w-5 h-5" />
                      Achievement
                    </button>
                  </div>
                </div>

                <div>
                  {socialData.feed.map(post => (
                    <Post key={post.id} post={post} />
                  ))}
                </div>
              </div>
            )}

            {/* Study Groups */}
            {activeTab === 'groups' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Study Groups</h2>
                  <button className="flex items-center gap-2 bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-4 py-2 rounded-lg transition-colors">
                    <Plus className="w-4 h-4" />
                    Create Group
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {socialData.studyGroups.map(group => (
                    <StudyGroupCard key={group.id} group={group} />
                  ))}
                </div>
              </div>
            )}

            {/* Events */}
            {activeTab === 'events' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Upcoming Events</h2>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                      This Week
                    </button>
                    <button className="flex items-center gap-2 bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-4 py-2 rounded-lg transition-colors">
                      <Plus className="w-4 h-4" />
                      Create Event
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {socialData.events.map(event => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Upcoming Events */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Upcoming Events</h3>
              
              <div className="space-y-4">
                {socialData.events.slice(0, 3).map(event => (
                  <div key={event.id} className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-10 h-10 bg-[#FFE6D0] rounded-lg flex items-center justify-center">
                      {event.image}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-sm text-gray-900">{event.title}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(event.date).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested Friends */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Suggested Friends</h3>
              
              <div className="space-y-3">
                {socialData.friends.slice(0, 3).map(friend => (
                  <div key={friend.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        {friend.avatar}
                      </div>
                      <div>
                        <div className="font-medium text-sm text-gray-900">{friend.name}</div>
                        <div className="text-xs text-gray-500">{friend.mutualFriends} mutual friends</div>
                      </div>
                    </div>
                    <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                      <UserPlus className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Stats */}
            <div className="bg-gradient-to-r from-[#FFF1D9] to-[#FFF4E6] rounded-xl p-6">
              <h3 className="font-semibold text-[#6E2C05] mb-4">Learning Community</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#7A6A63]">Active Learners</span>
                  <span className="font-semibold text-[#6E2C05]">1,247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A6A63]">Study Groups</span>
                  <span className="font-semibold text-[#6E2C05]">42</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A6A63]">Lessons Shared</span>
                  <span className="font-semibold text-[#6E2C05]">156</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A6A63]">Questions Answered</span>
                  <span className="font-semibold text-[#6E2C05]">892</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Create Post Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">Create Post</h2>
              <button onClick={() => setShowCreateModal(false)}>
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-[#FFD36E] to-[#FFB27F] rounded-full flex items-center justify-center text-lg">
                  {socialData.user.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{socialData.user.name}</div>
                  <div className="text-sm text-gray-500">Level {socialData.user.level} Explorer</div>
                </div>
              </div>

              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share what you're learning, ask a question, or celebrate an achievement..."
                className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              />

              <div className="flex items-center justify-between mt-4">
                <div className="flex gap-2">
                  <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
                    <Camera className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
                    <Video className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700 transition-colors">
                    <BookOpen className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={createPost}
                    disabled={!newPost.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 lg:hidden">
        <nav className="flex bg-white/90 backdrop-blur-sm rounded-2xl p-1 shadow-lg border border-gray-200">
          {['feed', 'groups', 'friends', 'events'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl capitalize text-sm transition-all ${
                activeTab === tab
                  ? "bg-[#FFD36E] text-[#5b3b1e] font-semibold"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default SocialHub;