import React, { useState, useEffect } from 'react';
import { Users, Crown, Settings, EditIcon as ExitIcon, Share, Mic, MicOff, Video, VideoOff } from 'lucide-react';
import { useCollaboration } from '../hooks/useCollaboration';
import { User } from '../types';
import CollaborativeWhiteboard from './CollaborativeWhiteboard';
import CollaborativeChat from './CollaborativeChat';
import CollaborativeQuiz from './CollaborativeQuiz';

interface GroupStudyRoomProps {
  roomId: string;
  user: User;
  onLeave: () => void;
}

const GroupStudyRoom: React.FC<GroupStudyRoomProps> = ({ roomId, user, onLeave }) => {
  const { doc, provider, awareness, connected, users } = useCollaboration(roomId, user);
  const [activeTab, setActiveTab] = useState<'whiteboard' | 'quiz' | 'chat'>('whiteboard');
  const [isHost, setIsHost] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);
  const [videoEnabled, setVideoEnabled] = useState(false);

  const tabs = [
    { id: 'whiteboard', label: 'Whiteboard', icon: '🎨' },
    { id: 'quiz', label: 'Quiz Together', icon: '🧠' },
    { id: 'chat', label: 'Chat', icon: '💬' },
  ];

  const userList = Array.from(users.values()).map(state => state.user).filter(Boolean);

  const shareRoom = async () => {
    const url = `${window.location.origin}/study-room/${roomId}`;
    if (navigator.share) {
      await navigator.share({
        title: 'Join my Cyber Study Room',
        text: 'Let\'s study cybersecurity together!',
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      // You could show a toast notification here
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${connected ? 'bg-green-400' : 'bg-red-400'}`}></div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Study Room: {roomId}
              </h1>
            </div>
            
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {userList.length} participant{userList.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Media Controls */}
            <button
              onClick={() => setMicEnabled(!micEnabled)}
              className={`p-2 rounded-lg transition-colors ${
                micEnabled 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
              title={micEnabled ? 'Mute' : 'Unmute'}
            >
              {micEnabled ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setVideoEnabled(!videoEnabled)}
              className={`p-2 rounded-lg transition-colors ${
                videoEnabled 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
              title={videoEnabled ? 'Stop Video' : 'Start Video'}
            >
              {videoEnabled ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
            </button>

            <button
              onClick={shareRoom}
              className="p-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-400 transition-colors"
              title="Share Room"
            >
              <Share className="h-4 w-4" />
            </button>

            <button
              onClick={onLeave}
              className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-400 transition-colors"
              title="Leave Room"
            >
              <ExitIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Participants */}
        <div className="flex items-center space-x-3 mt-4">
          {userList.map((participant, index) => (
            <div key={participant.id} className="flex items-center space-x-2">
              <div className="relative">
                <img
                  src={participant.avatar || 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100'}
                  alt={participant.name}
                  className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-700"
                />
                {index === 0 && (
                  <Crown className="absolute -top-1 -right-1 h-4 w-4 text-yellow-400" />
                )}
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {participant.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-120px)]">
        {/* Left Panel - Main Activity */}
        <div className="flex-1 p-6">
          {/* Tabs */}
          <div className="flex space-x-1 mb-6 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="h-full">
            {activeTab === 'whiteboard' && (
              <CollaborativeWhiteboard
                doc={doc}
                userId={user.id}
                className="h-full"
              />
            )}
            
            {activeTab === 'quiz' && (
              <CollaborativeQuiz
                doc={doc}
                user={user}
                className="h-full"
              />
            )}
            
            {activeTab === 'chat' && (
              <CollaborativeChat
                doc={doc}
                user={user}
                className="h-full"
              />
            )}
          </div>
        </div>

        {/* Right Panel - Chat (when not active tab) */}
        {activeTab !== 'chat' && (
          <div className="w-80 border-l border-gray-200 dark:border-gray-700">
            <CollaborativeChat
              doc={doc}
              user={user}
              className="h-full"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default GroupStudyRoom;