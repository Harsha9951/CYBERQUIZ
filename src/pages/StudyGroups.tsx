import React, { useState } from 'react';
import { Plus, Users, Crown, Lock, Globe, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import GroupStudyRoom from '../components/GroupStudyRoom';
import { CyberCoreEvents } from '../utils/cyberCoreEvents';

interface StudyRoom {
  id: string;
  name: string;
  description: string;
  hostId: string;
  hostName: string;
  participants: number;
  maxParticipants: number;
  isPrivate: boolean;
  createdAt: Date;
  topic: string;
}

const StudyGroups: React.FC = () => {
  const { user } = useApp();
  const navigate = useNavigate();
  const [currentRoom, setCurrentRoom] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTopic, setFilterTopic] = useState<string>('all');

  // Mock study rooms data
  const [studyRooms] = useState<StudyRoom[]>([
    {
      id: 'room-1',
      name: 'Phishing Defense Squad',
      description: 'Learning to identify and prevent phishing attacks together',
      hostId: 'host-1',
      hostName: 'Sarah Chen',
      participants: 4,
      maxParticipants: 8,
      isPrivate: false,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      topic: 'Phishing'
    },
    {
      id: 'room-2',
      name: 'Network Security Masters',
      description: 'Advanced network security concepts and hands-on practice',
      hostId: 'host-2',
      hostName: 'Mike Rodriguez',
      participants: 6,
      maxParticipants: 10,
      isPrivate: false,
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      topic: 'Network Security'
    },
    {
      id: 'room-3',
      name: 'Malware Analysis Lab',
      description: 'Studying different types of malware and detection techniques',
      hostId: 'host-3',
      hostName: 'Emily Davis',
      participants: 3,
      maxParticipants: 6,
      isPrivate: true,
      createdAt: new Date(Date.now() - 30 * 60 * 1000),
      topic: 'Malware'
    },
    {
      id: 'room-4',
      name: 'Beginner Cyber Basics',
      description: 'Perfect for newcomers to cybersecurity fundamentals',
      hostId: 'host-4',
      hostName: 'Alex Johnson',
      participants: 8,
      maxParticipants: 12,
      isPrivate: false,
      createdAt: new Date(Date.now() - 45 * 60 * 1000),
      topic: 'General'
    }
  ]);

  const topics = ['all', 'General', 'Phishing', 'Network Security', 'Malware', 'Password Security', 'Social Engineering'];

  const filteredRooms = studyRooms.filter(room => {
    const matchesSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTopic = filterTopic === 'all' || room.topic === filterTopic;
    return matchesSearch && matchesTopic;
  });

  const joinRoom = (roomId: string) => {
    setCurrentRoom(roomId);
    CyberCoreEvents.triggerGroupStudyJoined(roomId);
  };

  const leaveRoom = () => {
    setCurrentRoom(null);
    CyberCoreEvents.triggerGroupStudyLeft();
  };

  const createRoom = () => {
    // In a real app, this would create a new room
    const newRoomId = `room-${Date.now()}`;
    setCurrentRoom(newRoomId);
    setShowCreateModal(false);
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  if (currentRoom && user) {
    return (
      <GroupStudyRoom
        roomId={currentRoom}
        user={user}
        onLeave={leaveRoom}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                🎓 Study Groups
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Join collaborative study sessions and learn cybersecurity together
              </p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300 flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Create Room</span>
            </button>
          </div>

          {/* Search and Filters */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search study rooms..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={filterTopic}
                  onChange={(e) => setFilterTopic(e.target.value)}
                  className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-900 dark:text-white focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
                >
                  {topics.map(topic => (
                    <option key={topic} value={topic}>
                      {topic === 'all' ? 'All Topics' : topic}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Study Rooms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg dark:hover:shadow-cyan-500/10 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  {room.isPrivate ? (
                    <Lock className="h-5 w-5 text-yellow-500" />
                  ) : (
                    <Globe className="h-5 w-5 text-green-500" />
                  )}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    room.topic === 'General' 
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-800/20 dark:text-blue-400'
                      : room.topic === 'Phishing'
                      ? 'bg-red-100 text-red-800 dark:bg-red-800/20 dark:text-red-400'
                      : room.topic === 'Network Security'
                      ? 'bg-purple-100 text-purple-800 dark:bg-purple-800/20 dark:text-purple-400'
                      : 'bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400'
                  }`}>
                    {room.topic}
                  </span>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {formatTimeAgo(room.createdAt)}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {room.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                {room.description}
              </p>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Crown className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {room.hostName}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {room.participants}/{room.maxParticipants}
                  </span>
                </div>
              </div>

              <button
                onClick={() => joinRoom(room.id)}
                disabled={room.participants >= room.maxParticipants}
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white py-2 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {room.participants >= room.maxParticipants ? 'Room Full' : 'Join Room'}
              </button>
            </div>
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No study rooms found
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Try adjusting your search or create a new study room.
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-cyan-400 hover:to-purple-400 transition-all duration-300"
            >
              Create Your First Room
            </button>
          </div>
        )}

        {/* Create Room Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Create Study Room
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Room Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter room name..."
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    placeholder="Describe what you'll be studying..."
                    rows={3}
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Topic
                  </label>
                  <select className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white">
                    {topics.slice(1).map(topic => (
                      <option key={topic} value={topic}>{topic}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="private" className="rounded" />
                  <label htmlFor="private" className="text-sm text-gray-700 dark:text-gray-300">
                    Make room private
                  </label>
                </div>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={createRoom}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg hover:from-cyan-400 hover:to-purple-400 transition-all duration-300"
                >
                  Create Room
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyGroups;