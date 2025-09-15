import React, { useState, useEffect, useRef } from 'react';
import * as Y from 'yjs';
import { Send, Smile, ThumbsUp, Heart, Laugh } from 'lucide-react';
import { User } from '../types';

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  timestamp: number;
  reactions: { [emoji: string]: string[] }; // emoji -> userIds
  type: 'text' | 'system' | 'ai-response';
}

interface CollaborativeChatProps {
  doc: Y.Doc;
  user: User;
  className?: string;
}

const CollaborativeChat: React.FC<CollaborativeChatProps> = ({
  doc,
  user,
  className = '',
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messagesArray = doc.getArray<ChatMessage>('chat');
  const typingMap = doc.getMap<boolean>('typing');

  const reactions = [
    { emoji: '👍', icon: ThumbsUp, label: 'Like' },
    { emoji: '❤️', icon: Heart, label: 'Love' },
    { emoji: '😂', icon: Laugh, label: 'Laugh' },
    { emoji: '😊', icon: Smile, label: 'Smile' },
  ];

  useEffect(() => {
    const updateMessages = () => {
      setMessages(messagesArray.toArray());
    };

    const updateTyping = () => {
      const typingUsers: string[] = [];
      typingMap.forEach((isTyping, userId) => {
        if (isTyping && userId !== user.id) {
          typingUsers.push(userId);
        }
      });
      setIsTyping(typingUsers);
    };

    messagesArray.observe(updateMessages);
    typingMap.observe(updateTyping);
    
    updateMessages();
    updateTyping();

    return () => {
      messagesArray.unobserve(updateMessages);
      typingMap.unobserve(updateTyping);
    };
  }, [messagesArray, typingMap, user.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: `${user.id}-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      content: newMessage.trim(),
      timestamp: Date.now(),
      reactions: {},
      type: 'text',
    };

    messagesArray.push([message]);
    setNewMessage('');
    typingMap.set(user.id, false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewMessage(e.target.value);
    
    // Update typing indicator
    typingMap.set(user.id, e.target.value.length > 0);
    
    // Clear typing after 3 seconds of inactivity
    setTimeout(() => {
      if (newMessage === e.target.value) {
        typingMap.set(user.id, false);
      }
    }, 3000);
  };

  const addReaction = (messageId: string, emoji: string) => {
    const messageIndex = messages.findIndex(m => m.id === messageId);
    if (messageIndex === -1) return;

    const message = messages[messageIndex];
    const reactions = { ...message.reactions };
    
    if (!reactions[emoji]) {
      reactions[emoji] = [];
    }

    const userIndex = reactions[emoji].indexOf(user.id);
    if (userIndex === -1) {
      reactions[emoji].push(user.id);
    } else {
      reactions[emoji].splice(userIndex, 1);
      if (reactions[emoji].length === 0) {
        delete reactions[emoji];
      }
    }

    const updatedMessage = { ...message, reactions };
    messagesArray.delete(messageIndex, 1);
    messagesArray.insert(messageIndex, [updatedMessage]);
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="font-semibold text-gray-900 dark:text-white">Group Chat</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {messages.length} messages
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-96">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.userId === user.id ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs lg:max-w-md ${
              message.userId === user.id ? 'order-2' : 'order-1'
            }`}>
              {message.userId !== user.id && (
                <div className="flex items-center space-x-2 mb-1">
                  <img
                    src={message.userAvatar || 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100'}
                    alt={message.userName}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {message.userName}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              )}
              
              <div className={`rounded-2xl px-4 py-2 ${
                message.userId === user.id
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white'
                  : message.type === 'ai-response'
                  ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
              }`}>
                <p className="text-sm">{message.content}</p>
                
                {message.userId === user.id && (
                  <div className="text-xs opacity-75 mt-1">
                    {formatTime(message.timestamp)}
                  </div>
                )}
              </div>

              {/* Reactions */}
              {Object.keys(message.reactions).length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {Object.entries(message.reactions).map(([emoji, userIds]) => (
                    <button
                      key={emoji}
                      onClick={() => addReaction(message.id, emoji)}
                      className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs transition-colors ${
                        userIds.includes(user.id)
                          ? 'bg-cyan-100 dark:bg-cyan-800/20 text-cyan-800 dark:text-cyan-400'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      <span>{emoji}</span>
                      <span>{userIds.length}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Reaction buttons */}
              <div className="flex space-x-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {reactions.map(reaction => (
                  <button
                    key={reaction.emoji}
                    onClick={() => addReaction(message.id, reaction.emoji)}
                    className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    title={reaction.label}
                  >
                    <span className="text-sm">{reaction.emoji}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping.length > 0 && (
          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span>{isTyping.length === 1 ? 'Someone is' : `${isTyping.length} people are`} typing...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={handleInputChange}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all duration-300"
          />
          <button
            onClick={sendMessage}
            disabled={!newMessage.trim()}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg hover:from-cyan-400 hover:to-purple-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CollaborativeChat;