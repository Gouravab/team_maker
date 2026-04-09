import React, { useState } from 'react';
import { Users, User, Sparkles, Trophy, PartyPopper } from 'lucide-react';
import { joinRoom } from '../../services/api';

const JoinRoomForm = ({ roomId, onJoinSuccess }) => {
  const [formState, setFormState] = useState('form'); // 'form', 'waiting', 'assigned'
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    gender: ''
  });
  const [assignedParticipant, setAssignedParticipant] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    setFormState('waiting');

    try {
      const joinData = {
        name: formData.name,
        gender: formData.gender
      };
      
      const response = await joinRoom(roomId, joinData);
      setAssignedParticipant(response);
      setFormState('assigned');
      
      // Notify parent of successful join
      if (onJoinSuccess) {
        onJoinSuccess(response);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to join room. Please try again.');
      setFormState('form');
      console.error('Error joining room:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (formState === 'assigned' && assignedParticipant) {
    return <TeamAssignmentReveal participant={formData} data={assignedParticipant} />;
  }

  if (formState === 'waiting') {
    return <WaitingState name={formData.name} />;
  }

  return (
    <div className=\"w-full max-w-lg fade-in px-4 sm:px-0\">
      {/* Header */}
      <div className=\"text-center mb-6 sm:mb-8\">
        <div className=\"w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl 
                      flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/30\">
          <Users className=\"w-8 h-8 sm:w-10 sm:h-10 text-white\" />
        </div>
        <h1 className=\"text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2\">Join the Room</h1>
        <p className=\"text-slate-400 text-sm sm:text-base\">Enter your details to get started</p>
      </div>

      {/* Form Card */}
      <div className=\"glass-strong rounded-3xl p-6 sm:p-8 shadow-2xl\">
        <form onSubmit={handleSubmit} className=\"space-y-4 sm:space-y-6\">
          {error && (\n            <div className=\"p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm\">\n              {error}\n            </div>\n          )}\n\n          {/* Name Input */}
          <div>
            <label className=\"block text-sm font-semibold text-slate-300 mb-2 sm:mb-3\">
              Your Name
            </label>
            <input
              type=\"text\"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder=\"Enter your full name\"
              className=\"w-full px-4 py-2.5 sm:py-3.5 bg-slate-900/50 border border-slate-700 rounded-xl 
                       text-white placeholder-slate-500 text-base
                       focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 
                       transition-all duration-300\"
              required
            />
          </div>

          {/* Gender Selection */}
          <div>
            <label className=\"block text-sm font-semibold text-slate-300 mb-3\">
              Gender
            </label>
            <div className=\"grid grid-cols-2 gap-3 sm:gap-4\">
              <button
                type=\"button\"
                onClick={() => setFormData({ ...formData, gender: 'male' })}
                className={`p-3 sm:p-5 rounded-xl border-2 transition-all duration-300 group
                  ${formData.gender === 'male'
                    ? 'border-blue-500 bg-blue-500/10 scale-105 shadow-lg shadow-blue-500/20'
                    : 'border-slate-700 bg-slate-900/30 hover:border-slate-600'
                  }`}
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full mx-auto mb-2 sm:mb-3 flex items-center justify-center
                  ${formData.gender === 'male' 
                    ? 'bg-blue-500/30 border-2 border-blue-500' 
                    : 'bg-slate-800 border-2 border-slate-700 group-hover:border-slate-600'
                  } transition-all duration-300`}
                >
                  <User className={`w-5 h-5 sm:w-6 sm:h-6 ${formData.gender === 'male' ? 'text-blue-400' : 'text-slate-500'}`} />
                </div>
                <span className={`font-semibold text-sm sm:text-lg ${formData.gender === 'male' ? 'text-blue-400' : 'text-slate-400'}`}>
                  Male
                </span>
              </button>

              <button
                type=\"button\"
                onClick={() => setFormData({ ...formData, gender: 'female' })}
                className={`p-3 sm:p-5 rounded-xl border-2 transition-all duration-300 group
                  ${formData.gender === 'female'
                    ? 'border-pink-500 bg-pink-500/10 scale-105 shadow-lg shadow-pink-500/20'
                    : 'border-slate-700 bg-slate-900/30 hover:border-slate-600'
                  }`}
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full mx-auto mb-2 sm:mb-3 flex items-center justify-center
                  ${formData.gender === 'female' 
                    ? 'bg-pink-500/30 border-2 border-pink-500' 
                    : 'bg-slate-800 border-2 border-slate-700 group-hover:border-slate-600'
                  } transition-all duration-300`}
                >
                  <User className={`w-5 h-5 sm:w-6 sm:h-6 ${formData.gender === 'female' ? 'text-pink-400' : 'text-slate-500'}`} />
                </div>
                <span className={`font-semibold text-sm sm:text-lg ${formData.gender === 'female' ? 'text-pink-400' : 'text-slate-400'}`}>
                  Female
                </span>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type=\"submit\"
            disabled={!formData.name || !formData.gender || isLoading}
            className={`w-full py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300
              ${formData.name && formData.gender && !isLoading
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white shadow-lg shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 hover:-translate-y-1'
                : 'bg-slate-800 text-slate-600 cursor-not-allowed'
              }`}
          >
            <span className=\"flex items-center justify-center gap-2\">
              {isLoading ? (\n                <><span className=\"inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin\"></span> Joining...</>\n              ) : (\n                <><Sparkles className=\"w-5 h-5\" /> Join Room</>\n              )}\n            </span>
          </button>
        </form>

        {/* Room Info */}
        <div className=\"mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-slate-700\">
          <div className=\"text-center\">
            <p className=\"text-xs text-slate-500 mb-1\">Room Code</p>
            <p className=\"font-mono text-sm text-blue-400 font-semibold\">{roomId}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const WaitingState = ({ name }) => {
  return (
    <div className=\"w-full max-w-lg text-center fade-in px-4 sm:px-0\">
      <div className=\"glass-strong rounded-3xl p-8 sm:p-12 shadow-2xl\">
        {/* Animated Loader */}
        <div className=\"relative w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-6 sm:mb-8\">
          <div className=\"absolute inset-0 border-4 border-slate-800 rounded-full\"></div>
          <div className=\"absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin\"></div>
          <div className=\"absolute inset-4 border-4 border-purple-500 rounded-full border-b-transparent animate-spin\" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          <div className=\"absolute inset-0 flex items-center justify-center\">
            <Users className=\"w-8 h-8 sm:w-12 sm:h-12 text-blue-400\" />
          </div>
        </div>

        <h2 className=\"text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3\">
          Welcome, {name}! 👋
        </h2>
        <p className=\"text-slate-400 text-sm sm:text-base mb-6 sm:mb-8\">
          Waiting for team assignments...
        </p>

        {/* Status Messages */}
        <div className=\"space-y-2 sm:space-y-3\">
          <div className=\"flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-500\">
            <div className=\"w-2 h-2 bg-blue-500 rounded-full animate-pulse\"></div>
            <span>Connected to room</span>
          </div>
          <div className=\"flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-500\">
            <div className=\"w-2 h-2 bg-purple-500 rounded-full animate-pulse\" style={{ animationDelay: '0.5s' }}></div>
            <span>Timer is running</span>
          </div>
          <div className=\"flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-500\">
            <div className=\"w-2 h-2 bg-pink-500 rounded-full animate-pulse\" style={{ animationDelay: '1s' }}></div>
            <span>You'll be notified when ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const TeamAssignmentReveal = ({ participant, data }) => {
  const [showConfetti, setShowConfetti] = React.useState(true);

  const teamColor = ['from-orange-500 to-red-500', 'from-blue-500 to-cyan-500', 'from-purple-500 to-pink-500', 'from-green-500 to-emerald-500'][Math.floor(Math.random() * 4)];

  return (
    <div className=\"w-full max-w-2xl relative px-4 sm:px-0\">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className=\"absolute inset-0 pointer-events-none overflow-hidden\">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className=\"confetti absolute w-2 h-2 sm:w-3 sm:h-3 rounded-full\"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-5%',
                backgroundColor: ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'][Math.floor(Math.random() * 4)],
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      {/* Main Content */}
      <div className=\"text-center fade-in\">
        {/* Icon */}
        <div className=\"w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-3xl 
                      flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-2xl shadow-green-500/40 pop-in\">
          <Trophy className=\"w-8 h-8 sm:w-12 sm:h-12 text-white\" />
        </div>

        <div className=\"mb-4 sm:mb-6\">
          <PartyPopper className=\"w-12 h-12 sm:w-16 sm:h-16 text-yellow-400 mx-auto animate-bounce\" />
        </div>

        <h1 className=\"text-3xl sm:text-5xl font-bold mb-2 sm:mb-4 gradient-text\">
          Congratulations!
        </h1>
        <p className=\"text-base sm:text-xl text-slate-400 mb-6 sm:mb-12\">{participant.name}, you're all set!</p>

        {/* Team Card */}
        <div className=\"glass-strong rounded-3xl p-6 sm:p-10 shadow-2xl pop-in space-y-4 sm:space-y-6\" style={{ animationDelay: '0.3s' }}>
          <h2 className={`text-4xl sm:text-6xl font-bold bg-gradient-to-r ${teamColor} bg-clip-text text-transparent\">\n            Team {data.teamNumber || 1}\n          </h2>\n          \n          <p className=\"text-slate-400 text-sm sm:text-base\">Members assigned to your team</p>\n          \n          {/* Member Count */}\n          <div className=\"inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 \n                        border border-blue-500/30 rounded-2xl\">\n            <Users className=\"w-5 h-5 sm:w-8 sm:h-8 text-blue-400\" />\n            <p className=\"text-sm sm:text-lg font-bold text-white\">{data.memberCount || 0} Members</p>\n          </div>\n\n          {/* Success Message */}\n          <p className=\"text-sm sm:text-base text-green-400 mt-4\">✓ Successfully joined the room!</p>\n        </div>\n      </div>\n    </div>\n  );\n};
          <div className="mt-8 pt-8 border-t border-slate-700">
            <p className="text-slate-300 text-lg">
              Head over to your table and meet your amazing teammates! 🚀
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinRoomForm;