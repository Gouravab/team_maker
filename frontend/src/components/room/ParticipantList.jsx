import React from 'react';
import { Users, User, Search } from 'lucide-react';

const ParticipantList = ({ participants = [] }) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredParticipants = participants.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className=\"glass-strong rounded-3xl p-6 sm:p-8\">
      {/* Header */}
      <div className=\"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8\">
        <div className=\"flex items-center gap-3\">
          <div className=\"p-2 sm:p-3 bg-purple-500/20 rounded-xl\">
            <Users className=\"w-5 h-5 sm:w-6 sm:h-6 text-purple-400\" />
          </div>
          <div>
            <h2 className=\"text-xl sm:text-2xl font-bold text-white\">Live Lobby</h2>
            <p className=\"text-xs sm:text-sm text-slate-400\">
              {participants.length} {participants.length === 1 ? 'participant' : 'participants'} joined
            </p>
          </div>
        </div>

        {/* Animated Counter Badge */}
        <div className=\"px-4 py-2 bg-purple-500/20 border border-purple-500/40 rounded-full flex-shrink-0\">
          <span className=\"text-2xl sm:text-3xl font-bold gradient-text\">{participants.length}</span>
        </div>
      </div>

      {/* Search Bar */}
      {participants.length > 6 && (
        <div className=\"mb-6\">
          <div className=\"relative\">
            <Search className=\"absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-slate-500\" />
            <input
              type=\"text\"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder=\"Search participants...\"
              className=\"w-full pl-12 pr-4 py-2.5 sm:py-3 bg-slate-900/50 border border-slate-700 rounded-xl 
                       text-white placeholder-slate-500 text-sm sm:text-base
                       focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 
                       transition-all duration-300\"
            />
          </div>
        </div>
      )}

      {/* Participants Grid */}
      {filteredParticipants.length > 0 ? (
        <div className=\"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4\">
          {filteredParticipants.map((participant, index) => (
            <ParticipantCard 
              key={participant.id} 
              participant={participant} 
              index={index}
            />
          ))}
        </div>
      ) : participants.length === 0 ? (
        <EmptyState />
      ) : (
        <div className=\"text-center py-12\">
          <Search className=\"w-12 h-12 text-slate-600 mx-auto mb-3\" />
          <p className=\"text-slate-400\">No participants match your search</p>
        </div>
      )}
    </div>
  );
};

const ParticipantCard = ({ participant, index }) => {
  const isMale = participant.gender === 'male';
  
  return (
    <div 
      className=\"pop-in group cursor-pointer\"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className={`p-3 sm:p-4 rounded-xl border-2 transition-all duration-300
        ${isMale 
          ? 'bg-blue-500/5 border-blue-500/20 hover:border-blue-500/50 hover:bg-blue-500/10' 
          : 'bg-pink-500/5 border-pink-500/20 hover:border-pink-500/50 hover:bg-pink-500/10'
        } group-hover:scale-105 group-hover:shadow-lg\"}>
        {/* Avatar */}
        <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full mx-auto mb-2 sm:mb-3 flex items-center justify-center
          ${isMale 
            ? 'bg-blue-500/20 border-2 border-blue-500/40' 
            : 'bg-pink-500/20 border-2 border-pink-500/40'
          } group-hover:scale-110 transition-transform duration-300\"}>
          <User className={`w-6 h-6 sm:w-7 sm:h-7 ${isMale ? 'text-blue-400' : 'text-pink-400'}`} />
        </div>

        {/* Name */}
        <p className=\"text-center text-xs sm:text-sm font-semibold text-white truncate mb-1\">
          {participant.name}
        </p>
        
        {/* Gender Badge */}
        <p className={`text-center text-xs font-medium ${isMale ? 'text-blue-400' : 'text-pink-400'}`}>
          {isMale ? 'Male' : 'Female'}
        </p>
      </div>
    </div>
  );
};
          {participant.name}
        </p>

        {/* Gender Badge */}
        <div className="flex justify-center">
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium
            ${isMale 
              ? 'bg-blue-500/20 text-blue-400' 
              : 'bg-pink-500/20 text-pink-400'
            }`}
          >
            {participant.gender}
          </span>
        </div>

        {/* Online Indicator */}
        <div className="flex justify-center mt-2">
          <div className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${isMale ? 'bg-blue-500' : 'bg-pink-500'} animate-pulse`}></div>
            <span className="text-xs text-slate-500">online</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const EmptyState = () => {
  return (
    <div className="text-center py-16">
      <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
        <Users className="w-10 h-10 text-slate-600" />
      </div>
      <h3 className="text-xl font-bold text-slate-400 mb-2">Waiting for participants...</h3>
      <p className="text-slate-500 text-sm max-w-md mx-auto">
        Share the room link with participants. They'll appear here as soon as they join.
      </p>
      <div className="mt-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/30 border border-slate-700 rounded-xl">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
          <span className="text-sm text-slate-500">Listening for new joins...</span>
        </div>
      </div>
    </div>
  );
};

export default ParticipantList;