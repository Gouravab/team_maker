import React, { useState } from 'react';
import TeamCard from './TeamCard';
import { Trophy, Download, Shuffle, Lock, Unlock } from 'lucide-react';

// Mock teams data
const INITIAL_TEAMS = [
  {
    id: 1,
    name: 'Team Phoenix',
    table: 1,
    color: 'from-orange-500 to-red-500',
    members: [
      { id: 1, name: 'Alex Chen', gender: 'male' },
      { id: 2, name: 'Sarah Johnson', gender: 'female' },
      { id: 3, name: 'Michael Brown', gender: 'male' },
      { id: 4, name: 'Emily Davis', gender: 'female' },
    ]
  },
  {
    id: 2,
    name: 'Team Nexus',
    table: 2,
    color: 'from-blue-500 to-cyan-500',
    members: [
      { id: 5, name: 'David Wilson', gender: 'male' },
      { id: 6, name: 'Jessica Miller', gender: 'female' },
      { id: 7, name: 'Chris Taylor', gender: 'male' },
      { id: 8, name: 'Amanda White', gender: 'female' },
    ]
  },
  {
    id: 3,
    name: 'Team Catalyst',
    table: 3,
    color: 'from-purple-500 to-pink-500',
    members: [
      { id: 9, name: 'Ryan Martinez', gender: 'male' },
      { id: 10, name: 'Olivia Garcia', gender: 'female' },
      { id: 11, name: 'James Rodriguez', gender: 'male' },
      { id: 12, name: 'Sophia Lee', gender: 'female' },
    ]
  },
  {
    id: 4,
    name: 'Team Quantum',
    table: 4,
    color: 'from-green-500 to-emerald-500',
    members: [
      { id: 13, name: 'Daniel Kim', gender: 'male' },
      { id: 14, name: 'Isabella Anderson', gender: 'female' },
      { id: 15, name: 'Matthew Thomas', gender: 'male' },
      { id: 16, name: 'Mia Jackson', gender: 'female' },
    ]
  },
];

const TeamBoard = ({ teams: initialTeams = [] }) => {
  const [teams, setTeams] = useState(initialTeams.length > 0 ? initialTeams : INITIAL_TEAMS);
  const [isLocked, setIsLocked] = useState(false);
  const [draggedMember, setDraggedMember] = useState(null);

  const handleRenameTeam = (teamId, newName) => {
    if (isLocked) return;
    setTeams(teams.map(t => 
      t.id === teamId ? { ...t, name: newName } : t
    ));
  };

  const handleDragStart = (member, fromTeamId) => {
    if (isLocked) return;
    setDraggedMember({ member, fromTeamId });
  };

  const handleDrop = (toTeamId) => {
    if (!draggedMember || isLocked || draggedMember.fromTeamId === toTeamId) {
      setDraggedMember(null);
      return;
    }

    setTeams(teams.map(t => {
      if (t.id === draggedMember.fromTeamId) {
        return { ...t, members: t.members.filter(m => m.id !== draggedMember.member.id) };
      }
      if (t.id === toTeamId) {
        return { ...t, members: [...t.members, draggedMember.member] };
      }
      return t;
    }));
    
    setDraggedMember(null);
  };

  const handleReshuffle = () => {
    if (isLocked) return;
    
    // Collect all members
    const allMembers = teams.flatMap(t => t.members);
    
    // Shuffle array
    const shuffled = [...allMembers].sort(() => Math.random() - 0.5);
    
    // Redistribute
    const teamSize = Math.ceil(shuffled.length / teams.length);
    const newTeams = teams.map((team, index) => ({
      ...team,
      members: shuffled.slice(index * teamSize, (index + 1) * teamSize)
    }));
    
    setTeams(newTeams);
  };

  const handleExport = () => {
    const exportData = teams.map(team => ({
      teamName: team.name,
      table: team.table,
      members: team.members.map(m => ({ name: m.name, gender: m.gender }))
    }));
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'team-assignments.json';
    a.click();
  };

  const totalMembers = teams.reduce((sum, team) => sum + team.members.length, 0);

  return (
    <div className=\"min-h-screen relative overflow-hidden px-4 sm:px-6 py-8 sm:py-12\">
      {/* Background Decoration */}
      <div className=\"absolute inset-0 overflow-hidden pointer-events-none\">
        <div className=\"absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/5 rounded-full blur-3xl\"></div>
        <div className=\"absolute bottom-0 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/5 rounded-full blur-3xl\"></div>
      </div>

      <div className=\"relative z-10 max-w-7xl mx-auto\">
        {/* Header */}
        <div className=\"mb-8 sm:mb-12 fade-in\">
          <div className=\"flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 mb-6 sm:mb-0\">
            <div className=\"flex items-center gap-3 sm:gap-4\">
              <div className=\"w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl 
                            flex items-center justify-center shadow-lg shadow-yellow-500/30 flex-shrink-0\">
                <Trophy className=\"w-7 h-7 sm:w-8 sm:h-8 text-white\" />
              </div>
              <div>
                <h1 className=\"text-2xl sm:text-3xl md:text-4xl font-bold gradient-text\">Team Assignments</h1>
                <p className=\"text-slate-400 text-xs sm:text-sm\">
                  {teams.length} teams • {totalMembers} participants
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className=\"flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto\">
              <button
                onClick={() => setIsLocked(!isLocked)}
                className={`px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 flex items-center gap-2 flex-shrink-0
                  ${isLocked 
                    ? 'bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30' 
                    : 'bg-green-500/20 border border-green-500/40 text-green-400 hover:bg-green-500/30'
                  }`}
              >
                {isLocked ? <Lock className=\"w-4 h-4\" /> : <Unlock className=\"w-4 h-4\" />}
                <span className=\"hidden sm:inline\">{isLocked ? 'Locked' : 'Unlocked'}</span>
              </button>

              <button
                onClick={handleReshuffle}
                disabled={isLocked}
                className={`px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl font-medium text-xs sm:text-sm transition-all duration-300 flex items-center gap-2 flex-shrink-0
                  ${isLocked
                    ? 'bg-slate-800/50 text-slate-600 cursor-not-allowed'
                    : 'bg-purple-500/20 border border-purple-500/40 text-purple-400 hover:bg-purple-500/30'
                  }`}
              >
                <Shuffle className=\"w-4 h-4\" />
                <span className=\"hidden sm:inline\">Reshuffle</span>
              </button>

              <button
                onClick={handleExport}
                className=\"px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl font-medium text-xs sm:text-sm bg-blue-500/20 border border-blue-500/40 
                         text-blue-400 hover:bg-blue-500/30 transition-all duration-300 flex items-center gap-2 flex-shrink-0\"
              >
                <Download className=\"w-4 h-4\" />
                <span className=\"hidden sm:inline\">Export</span>
              </button>
            </div>
          </div>
        </div>

        {/* Instructions */}
        {!isLocked && (
          <div className=\"mb-6 sm:mb-8 p-3 sm:p-4 glass-strong rounded-lg sm:rounded-xl border-l-4 border-blue-500 fade-in-delay-1 text-xs sm:text-sm\">
            <p className=\"text-slate-300\">
              💡 <strong>Tip:</strong> Click team names to rename • Drag members between teams to reassign • Lock when finalized
            </p>
          </div>
        )}

        {/* Teams Grid */}
        <div className=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12\">
          {teams.map((team, index) => (
            <div
              key={team.id}
              className=\"fade-in-delay-2\"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <TeamCard
                team={team}
                isLocked={isLocked}
                onRename={handleRenameTeam}
                onDragStart={handleDragStart}
                onDrop={handleDrop}
              />
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 fade-in-delay-3\">
          <div className=\"glass-strong rounded-2xl p-4 sm:p-6\">
            <div className=\"flex items-center justify-between\">
              <div>
                <p className=\"text-slate-400 text-xs sm:text-sm mb-1\">Total Teams</p>
                <p className=\"text-2xl sm:text-3xl font-bold text-white\">{teams.length}</p>
              </div>
              <div className=\"w-10 h-10 sm:w-12 sm:h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0\">
                <Trophy className=\"w-5 h-5 sm:w-6 sm:h-6 text-blue-400\" />
              </div>
            </div>
          </div>

          <div className=\"glass-strong rounded-2xl p-4 sm:p-6\">
            <div className=\"flex items-center justify-between\">
              <div>
                <p className=\"text-slate-400 text-xs sm:text-sm mb-1\">Average Team Size</p>
                <p className=\"text-2xl sm:text-3xl font-bold text-white\">
                  {(totalMembers / teams.length).toFixed(1)}
                </p>
              </div>
              <div className=\"w-10 h-10 sm:w-12 sm:h-12 bg-purple-500/20 rounded-xl flex items-center justify-center flex-shrink-0\">
                <svg className=\"w-5 h-5 sm:w-6 sm:h-6 text-purple-400\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\">
                  <path strokeLinecap=\"round\" strokeLinejoin=\"round\" strokeWidth={2} d=\"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z\" />
                </svg>
              </div>
            </div>
          </div>

          <div className=\"glass-strong rounded-2xl p-4 sm:p-6\">
            <div className=\"flex items-center justify-between\">
              <div>
                <p className=\"text-slate-400 text-xs sm:text-sm mb-1\">Status</p>
                <p className={`text-lg sm:text-xl font-bold ${isLocked ? 'text-red-400' : 'text-green-400'}`}>
                  {isLocked ? 'Locked' : 'Editable'}
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isLocked ? 'bg-red-500/20' : 'bg-green-500/20'
              }`}>
                {isLocked ? <Lock className=\"w-5 h-5 sm:w-6 sm:h-6 text-red-400\" /> : <Unlock className=\"w-5 h-5 sm:w-6 sm:h-6 text-green-400\" />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamBoard;