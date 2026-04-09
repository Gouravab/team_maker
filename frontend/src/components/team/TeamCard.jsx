import React, { useState } from 'react';
import { Edit2, GripVertical, User, MapPin } from 'lucide-react';

const TeamCard = ({ team, isLocked, onRename, onDragStart, onDrop }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(team.name);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleRenameSubmit = () => {
    if (tempName.trim() && tempName !== team.name) {
      onRename(team.id, tempName.trim());
    } else {
      setTempName(team.name);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleRenameSubmit();
    } else if (e.key === 'Escape') {
      setTempName(team.name);
      setIsEditing(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    onDrop(team.id);
  };

  const maleCount = team.members.filter(m => m.gender === 'male').length;
  const femaleCount = team.members.filter(m => m.gender === 'female').length;

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`glass-strong rounded-2xl p-6 transition-all duration-300 h-full flex flex-col
        ${isDragOver 
          ? 'border-2 border-blue-500 bg-blue-500/10 scale-105' 
          : 'border border-slate-700 hover:border-slate-600'
        }`}
    >
      {/* Team Header */}
      <div className="mb-4 pb-4 border-b border-slate-700">
        <div className="flex items-start justify-between mb-3">
          {isEditing ? (
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              onBlur={handleRenameSubmit}
              onKeyDown={handleKeyDown}
              autoFocus
              className="flex-1 px-3 py-2 bg-slate-900/80 border border-blue-500 rounded-lg 
                       text-white font-bold text-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          ) : (
            <div className="flex items-center gap-2 flex-1 group">
              <h3 className={`text-xl font-bold bg-gradient-to-r ${team.color} bg-clip-text text-transparent`}>
                {team.name}
              </h3>
              {!isLocked && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-1.5 rounded-lg hover:bg-slate-800 transition-all duration-200 opacity-0 group-hover:opacity-100"
                >
                  <Edit2 className="w-4 h-4 text-slate-400" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Team Meta */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Table Number */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-800/50 rounded-lg">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-semibold text-slate-300">Table {team.table}</span>
          </div>

          {/* Member Count */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-800/50 rounded-lg">
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-semibold text-slate-300">{team.members.length} members</span>
          </div>
        </div>

        {/* Gender Distribution Mini Bar */}
        <div className="mt-3 h-1.5 bg-slate-800 rounded-full overflow-hidden flex">
          <div 
            className="bg-blue-500 transition-all duration-500"
            style={{ width: `${(maleCount / team.members.length) * 100}%` }}
          />
          <div 
            className="bg-pink-500 transition-all duration-500"
            style={{ width: `${(femaleCount / team.members.length) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-xs text-blue-400">{maleCount}M</span>
          <span className="text-xs text-pink-400">{femaleCount}F</span>
        </div>
      </div>

      {/* Members List */}
      <div className="flex-1 space-y-2 overflow-y-auto max-h-80">
        {team.members.length > 0 ? (
          team.members.map((member, index) => (
            <MemberCard
              key={member.id}
              member={member}
              teamId={team.id}
              index={index}
              isLocked={isLocked}
              onDragStart={onDragStart}
            />
          ))
        ) : (
          <div className="text-center py-8 text-slate-500 text-sm">
            <User className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No members yet</p>
            <p className="text-xs mt-1">Drag members here</p>
          </div>
        )}
      </div>
    </div>
  );
};

const MemberCard = ({ member, teamId, index, isLocked, onDragStart }) => {
  const isMale = member.gender === 'male';

  return (
    <div
      draggable={!isLocked}
      onDragStart={() => onDragStart(member, teamId)}
      className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200
        ${isMale 
          ? 'bg-blue-500/5 border-blue-500/20 hover:border-blue-500/40 hover:bg-blue-500/10' 
          : 'bg-pink-500/5 border-pink-500/20 hover:border-pink-500/40 hover:bg-pink-500/10'
        }
        ${!isLocked ? 'cursor-move hover:scale-[1.02]' : 'cursor-default'}
        group`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Drag Handle */}
      {!isLocked && (
        <GripVertical className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0" />
      )}

      {/* Avatar */}
      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
        ${isMale 
          ? 'bg-blue-500/20 border-2 border-blue-500/30' 
          : 'bg-pink-500/20 border-2 border-pink-500/30'
        } group-hover:scale-110 transition-transform duration-200`}
      >
        <User className={`w-5 h-5 ${isMale ? 'text-blue-400' : 'text-pink-400'}`} />
      </div>

      {/* Name */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-white text-sm truncate">
          {member.name}
        </p>
        <p className={`text-xs ${isMale ? 'text-blue-400' : 'text-pink-400'}`}>
          {member.gender}
        </p>
      </div>

      {/* Status Indicator */}
      <div className={`w-2 h-2 rounded-full ${isMale ? 'bg-blue-500' : 'bg-pink-500'} flex-shrink-0`} />
    </div>
  );
};

export default TeamCard;