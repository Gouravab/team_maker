import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Timer from '../components/room/Timer';
import ParticipantList from '../components/room/ParticipantList';
import JoinRoomForm from '../components/room/JoinRoomForm';
import TeamBoard from '../components/team/TeamBoard';
import { fetchRoom, generateTeams } from '../services/api';
import { Users, LogOut } from 'lucide-react';

const RoomDashboard = () => {
  const { roomId } = useParams();
  const [view, setView] = useState('participant'); // 'host', 'participant', 'teams'
  const [timerComplete, setTimerComplete] = useState(false);
  const [roomData, setRoomData] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [teams, setTeams] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [hasJoined, setHasJoined] = useState(false);

  // Fetch room data on mount
  useEffect(() => {
    const loadRoom = async () => {
      try {
        const data = await fetchRoom(roomId);
        setRoomData(data);
        setParticipants(data.participants || []);
        setIsLoading(false);
      } catch (err) {
        setError('Failed to load room data');
        console.error('Error loading room:', err);
        setIsLoading(false);
      }
    };

    loadRoom();
    // Poll for updates every 2 seconds
    const interval = setInterval(loadRoom, 2000);
    return () => clearInterval(interval);
  }, [roomId]);

  const handleTimerComplete = async () => {
    setTimerComplete(true);
    setView('teams');
    
    // Generate teams
    try {
      const teamsData = await generateTeams(roomId, 4);
      setTeams(Array.isArray(teamsData) ? teamsData : teamsData.teams || []);
    } catch (err) {
      console.error('Error generating teams:', err);
    }
  };

  const handleJoinSuccess = (data) => {
    setHasJoined(true);
    // Reload room data
    fetchRoom(roomId).then(newData => {
      setRoomData(newData);
      setParticipants(newData.participants || []);
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading room...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="text-red-400 text-6xl mb-4">âš ï¸</div>
          <h2 className="text-2xl font-bold text-white mb-2">Error</h2>
          <p className="text-slate-400 mb-6">{error}</p>
          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl transition-all"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!hasJoined) {
    return (
      <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative z-10">
          <JoinRoomForm roomId={roomId} onJoinSuccess={handleJoinSuccess} />
        </div>
      </div>
    );
  }

  // Host view
  if (view === 'host') {
    return (
      <HostView 
        roomId={roomId}
        roomData={roomData}
        participants={participants}
        onTimerComplete={handleTimerComplete}
      />
    );
  }

  // Teams view
  if (view === 'teams') {
    return (
      <div className="min-h-screen relative overflow-hidden px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-2">Teams Generated</h1>
            <p className="text-slate-400 text-sm sm:text-base">Room: <span className="font-mono text-blue-400">{roomId}</span></p>
          </div>
          <TeamBoard teams={teams} />
        </div>
      </div>
    );
  }

  // Participant view (default)
  return (
    <div className="min-h-screen relative overflow-hidden px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2">Room Lobby</h1>
            <p className="text-slate-400 text-sm sm:text-base">Code: <span className="font-mono text-blue-400">{roomId}</span></p>
          </div>
          <button
            onClick={() => setHasJoined(false)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-all text-sm"
          >
            <LogOut className="w-4 h-4" />
            Leave Room
          </button>
        </div>
        <ParticipantList participants={participants} />
      </div>
    </div>
  );
};

// Host Dashboard View
const HostView = ({ roomId, roomData, participants, onTimerComplete }) => {
  const stats = {
    total: participants.length,
    male: participants.filter(p => p.gender === 'male').length,
    female: participants.filter(p => p.gender === 'female').length,
  };

  const malePercent = stats.total > 0 ? (stats.male / stats.total) * 100 : 0;
  const femalePercent = stats.total > 0 ? (stats.female / stats.total) * 100 : 0;
  const maxParticipants = roomData?.maxParticipants || 150;
  const capacityPercent = (stats.total / maxParticipants) * 100;

  return (
    <div className="relative overflow-hidden px-4 sm:px-6 py-8 sm:py-12 min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8 sm:mb-12 fade-in">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-text mb-2">Host Command Center</h1>
        <p className="text-slate-400 text-sm sm:text-base">Room: <span className="font-mono text-blue-400">{roomId}</span> â€¢ {roomData?.name}</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Main Content - Left Column */}
        <div className="lg:col-span-2 space-y-6 sm:space-y-8">
          {/* Timer */}
          <div className="glass-strong rounded-3xl p-6 sm:p-8">
            <Timer onComplete={onTimerComplete} />
          </div>

          {/* Participants List */}
          <ParticipantList participants={participants} />
        </div>

        {/* Stats Sidebar - Right Column */}
        <div className="space-y-6 sm:space-y-8">
          {/* Gender Distribution */}
          <div className="glass-strong rounded-2xl p-6 sm:p-8 fade-in-delay-1">
            <h3 className="text-base sm:text-lg font-bold text-white mb-6 flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              Gender Distribution
            </h3>
            
            <div className="space-y-4 sm:space-y-6">
              {/* Male */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs sm:text-sm font-medium text-blue-400">Male</span>
                  <span className="text-xs sm:text-sm font-bold text-white">{stats.male} ({malePercent.toFixed(0)}%)</span>
                </div>
                <div className="h-2 sm:h-3 bg-slate-900/50 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-500 rounded-full"
                    style={{ width: `${malePercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Female */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs sm:text-sm font-medium text-pink-400">Female</span>
                  <span className="text-xs sm:text-sm font-bold text-white">{stats.female} ({femalePercent.toFixed(0)}%)</span>
                </div>
                <div className="h-2 sm:h-3 bg-slate-900/50 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-pink-500 to-pink-400 transition-all duration-500 rounded-full"
                    style={{ width: `${femalePercent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Room Capacity */}
          <div className="glass-strong rounded-2xl p-6 sm:p-8 fade-in-delay-2">
            <h3 className="text-base sm:text-lg font-bold text-white mb-6 flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              Room Capacity
            </h3>
            
            <div className="flex items-center justify-center mb-6">
              <div className="relative w-32 h-32 sm:w-40 sm:h-40">
                {/* Background Circle */}
                <svg className="transform -rotate-90 w-full h-full">
                  <circle
                    cx="50%"
                    cy="50%"
                    r="40%"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-slate-800"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    r="40%"
                    stroke="url(#capacityGradient)"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray="251.2"
                    strokeDashoffset={`${251.2 * (1 - capacityPercent / 100)}`}
                    className="transition-all duration-1000"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="capacityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
                
                {/* Center Text */}
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-3xl sm:text-4xl font-bold text-white">{stats.total}</span>
                  <span className="text-xs sm:text-sm text-slate-400">/ {maxParticipants}</span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-xs sm:text-sm text-slate-400">
                {maxParticipants - stats.total} slots remaining
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="glass-strong rounded-2xl p-6 sm:p-8 fade-in-delay-3 hidden sm:block">
            <h3 className="text-base sm:text-lg font-bold text-white mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Quick Stats
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-2 bg-slate-900/30 rounded-lg">
                <span className="text-xs text-slate-400">Average Gender</span>
                <span className="text-sm font-bold text-white">{stats.total > 0 ? (50).toFixed(0) : 0}%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-900/30 rounded-lg">
                <span className="text-xs text-slate-400">Capacity Used</span>
                <span className="text-sm font-bold text-white">{capacityPercent.toFixed(0)}%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-900/30 rounded-lg">
                <span className="text-xs text-slate-400">Participants</span>
                <span className="text-sm font-bold text-white">{stats.total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDashboard;
