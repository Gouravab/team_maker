import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Users, Timer, Shield, Zap, Target, Copy, Check } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import { createRoom } from '../services/api';

const CreateRoom = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [createdRoom, setCreatedRoom] = useState(null);
  const [copied, setCopied] = useState(false);
  const [roomConfig, setRoomConfig] = useState({
    roomName: '',
    timerDuration: 120,
    teamSize: 4,
    groupingMode: 'balanced',
    maxParticipants: 150
  });

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const roomData = {
        name: roomConfig.roomName,
        maxParticipants: roomConfig.maxParticipants,
        teamSize: roomConfig.teamSize
      };
      
      const response = await createRoom(roomData);
      setCreatedRoom(response);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create room. Please try again.');
      console.error('Error creating room:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = () => {
    if (createdRoom?.joinCode) {
      navigator.clipboard.writeText(createdRoom.joinCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNavigateToRoom = () => {
    if (createdRoom?.id) {
      navigate(`/room/${createdRoom.joinCode}`);
    }
  };

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-Time Sync",
      description: "Live updates across all devices with WebSocket technology",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Smart Balancing",
      description: "AI-powered team distribution for fair and balanced groups",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Up to 150 Users",
      description: "Scalable architecture supporting large gatherings",
      color: "from-orange-500 to-red-500"
    }
  ];

  if (createdRoom) {
    return (
      <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* Success Card */}
        <div className="relative z-10 max-w-md w-full fade-in">
          <div className="glass-strong rounded-3xl p-6 sm:p-8 text-center">
            {/* Success Icon */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-2 border-green-500/40 rounded-2xl flex items-center justify-center mx-auto mb-6 sm:mb-8">
              <Check className="w-8 h-8 sm:w-10 sm:h-10 text-green-400" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">Room Created!</h2>
            <p className="text-slate-400 mb-6 sm:mb-8">Your room is ready. Share the code with participants.</p>

            {/* Room Info */}
            <div className="bg-slate-900/50 rounded-2xl p-6 sm:p-8 mb-6 sm:mb-8 border border-slate-700">
              <div className="mb-4">
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">Room Name</p>
                <p className="text-lg sm:text-xl font-bold text-white break-words">{createdRoom.name}</p>
              </div>

              <div className="border-t border-slate-700 pt-4">
                <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">Join Code</p>
                <div className="flex gap-2 items-center">
                  <code className="flex-1 px-4 py-2 bg-slate-800/50 rounded-lg text-center text-base sm:text-lg font-mono font-bold text-blue-400 break-all">
                    {createdRoom.joinCode}
                  </code>
                  <button
                    onClick={handleCopyCode}
                    className="p-3 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-all duration-300"
                    title="Copy join code"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-green-400" />
                    ) : (
                      <Copy className="w-5 h-5 text-blue-400" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleNavigateToRoom}
                className="w-full px-6 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold rounded-xl transition-all duration-300 hover:shadow-lg"
              >
                <span className="flex items-center justify-center gap-2">
                  <Users className="w-5 h-5" />
                  Go to Room
                </span>
              </button>

              <button
                onClick={() => {
                  setCreatedRoom(null);
                  setRoomConfig({
                    roomName: '',
                    timerDuration: 120,
                    teamSize: 4,
                    groupingMode: 'balanced',
                    maxParticipants: 150
                  });
                }}
                className="w-full px-6 py-3 sm:py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all duration-300"
              >
                Create Another Room
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-12 md:py-20">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-16 fade-in">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-4 sm:mb-6">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-xs sm:text-sm font-medium text-blue-400">Powered by Real-Time Technology</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 sm:mb-6 leading-tight">
            Create New Room
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Configure your team grouping session with smart settings
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {/* Left: Create Room Form */}
          <div className="lg:col-span-2 fade-in-delay-1">
            <div className="glass-strong rounded-3xl p-6 sm:p-8 shadow-2xl">
              <form onSubmit={handleCreateRoom} className="space-y-4 sm:space-y-6">
                {error && (
                  <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                    {error}
                  </div>
                )}

                {/* Room Name */}
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2 sm:mb-3">
                    Room Name
                  </label>
                  <input
                    type="text"
                    value={roomConfig.roomName}
                    onChange={(e) => setRoomConfig({ ...roomConfig, roomName: e.target.value })}
                    placeholder="e.g., Workshop Team Formation"
                    className="w-full px-4 py-2.5 sm:py-3.5 bg-slate-900/50 border border-slate-700 rounded-xl 
                             text-white placeholder-slate-500 text-base
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 
                             transition-all duration-300"
                    required
                  />
                </div>

                {/* Team Size */}
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2 sm:mb-3">
                    Team Size
                  </label>
                  <select
                    value={roomConfig.teamSize}
                    onChange={(e) => setRoomConfig({ ...roomConfig, teamSize: parseInt(e.target.value) })}
                    className="w-full px-4 py-2.5 sm:py-3.5 bg-slate-900/50 border border-slate-700 rounded-xl 
                             text-white text-base
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 
                             transition-all duration-300 cursor-pointer"
                  >
                    {[2, 3, 4, 5, 6, 8, 10].map(size => (
                      <option key={size} value={size}>{size} members per team</option>
                    ))}
                  </select>
                </div>

                {/* Max Participants */}
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2 sm:mb-3">
                    Max Participants
                  </label>
                  <input
                    type="number"
                    value={roomConfig.maxParticipants}
                    onChange={(e) => setRoomConfig({ ...roomConfig, maxParticipants: parseInt(e.target.value) })}
                    min="2"
                    max="500"
                    className="w-full px-4 py-2.5 sm:py-3.5 bg-slate-900/50 border border-slate-700 rounded-xl 
                             text-white text-base
                             focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 
                             transition-all duration-300"
                    required
                  />
                </div>

                {/* Grouping Mode */}
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-3">
                    Grouping Strategy
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRoomConfig({ ...roomConfig, groupingMode: 'balanced' })}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 text-left text-sm sm:text-base
                        ${roomConfig.groupingMode === 'balanced'
                          ? 'border-blue-500 bg-blue-500/10'
                          : 'border-slate-700 bg-slate-900/30 hover:border-slate-600'}`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-2 h-2 rounded-full ${roomConfig.groupingMode === 'balanced' ? 'bg-blue-500' : 'bg-slate-600'}`}></div>
                        <span className="font-semibold text-white">Balanced</span>
                      </div>
                      <p className="text-xs text-slate-400">Equal gender distribution</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRoomConfig({ ...roomConfig, groupingMode: 'random' })}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 text-left text-sm sm:text-base
                        ${roomConfig.groupingMode === 'random'
                          ? 'border-blue-500 bg-blue-500/10'
                          : 'border-slate-700 bg-slate-900/30 hover:border-slate-600'}`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <div className={`w-2 h-2 rounded-full ${roomConfig.groupingMode === 'random' ? 'bg-blue-500' : 'bg-slate-600'}`}></div>
                        <span className="font-semibold text-white">Random</span>
                      </div>
                      <p className="text-xs text-slate-400">Fully randomized mix</p>
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading || !roomConfig.roomName}
                  className="w-full px-6 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:from-slate-600 disabled:to-slate-600 text-white font-bold rounded-xl text-base sm:text-lg
                           shadow-lg hover:shadow-2xl transform hover:-translate-y-1 
                           transition-all duration-300 disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none"
                >
                  <span className="flex items-center justify-center gap-2">
                    {isLoading ? (
                      <><span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span> Creating...</>
                    ) : (
                      <><Sparkles className="w-5 h-5" /> Create Room</>
                    )}
                  </span>
                </button>
              </form>
            </div>
          </div>

          {/* Right: Features */}
          <div className="space-y-4 sm:space-y-6 fade-in-delay-2">
            <div className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">Why Choose Us?</h3>
              
              <div className="space-y-4 sm:space-y-6">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex gap-4 items-start group cursor-pointer"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${feature.color} 
                                  flex items-center justify-center flex-shrink-0 text-white
                                  group-hover:scale-110 transition-transform duration-300">${feature.icon}</div>
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                        {feature.title}
                      </h4>
                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Card */}
            <div className="glass rounded-3xl p-6 sm:p-8 hidden sm:block">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">Live Stats</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text-primary mb-1">2.4K+</div>
                  <div className="text-xs text-slate-400">Rooms</div>
                </div>
                <div className="text-center border-x border-slate-700">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text-accent mb-1">48K+</div>
                  <div className="text-xs text-slate-400">Teams</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">99.8%</div>
                  <div className="text-xs text-slate-400">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRoom;
