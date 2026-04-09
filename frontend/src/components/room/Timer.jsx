import React, { useState, useEffect } from 'react';
import { Clock, Pause, Play, RotateCcw } from 'lucide-react';

const Timer = ({ initialTime = 120, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isRunning || isPaused) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          if (onComplete) onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isPaused, onComplete]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isUrgent = timeLeft <= 10 && timeLeft > 0;
  const isComplete = timeLeft === 0;
  const progress = (timeLeft / initialTime) * 100;

  const handleReset = () => {
    setTimeLeft(initialTime);
    setIsRunning(true);
    setIsPaused(false);
  };

  const handleTogglePause = () => {
    setIsPaused(!isPaused);
  };

  return (
    <div className="glass-strong rounded-3xl p-8 relative overflow-hidden">
      {/* Background Effect */}
      <div className={`absolute inset-0 transition-all duration-1000 ${
        isComplete 
          ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20' 
          : isUrgent 
          ? 'bg-gradient-to-br from-red-500/20 to-orange-500/20 animate-pulse' 
          : 'bg-gradient-to-br from-blue-500/10 to-purple-500/10'
      }`}></div>

      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl ${
              isComplete 
                ? 'bg-green-500/20' 
                : isUrgent 
                ? 'bg-red-500/20 animate-pulse' 
                : 'bg-blue-500/20'
            }`}>
              <Clock className={`w-6 h-6 ${
                isComplete 
                  ? 'text-green-400' 
                  : isUrgent 
                  ? 'text-red-400' 
                  : 'text-blue-400'
              }`} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">
                {isComplete ? 'Time\'s Up!' : 'Timer Countdown'}
              </h2>
              <p className="text-sm text-slate-400">
                {isComplete 
                  ? 'Teams are ready to be formed' 
                  : isPaused 
                  ? 'Timer paused' 
                  : 'Waiting for participants to join'}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleTogglePause}
              disabled={isComplete}
              className={`p-3 rounded-xl transition-all duration-300 ${
                isComplete
                  ? 'bg-slate-800/50 text-slate-600 cursor-not-allowed'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
            </button>
            <button
              onClick={handleReset}
              className="p-3 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all duration-300"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Timer Display */}
        <div className="flex items-center justify-center py-12 mb-8">
          <div className="relative">
            {/* Glow Effect for Urgent State */}
            {isUrgent && (
              <div className="absolute inset-0 blur-3xl bg-red-500/40 animate-pulse -z-10"></div>
            )}
            
            {/* Timer Numbers */}
            <div className={`text-9xl font-bold tracking-tight transition-all duration-300 ${
              isComplete 
                ? 'gradient-text-accent scale-110' 
                : isUrgent 
                ? 'text-red-400 animate-pulse' 
                : 'gradient-text-primary'
            }`}>
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>

            {/* Completion Checkmark */}
            {isComplete && (
              <div className="absolute -top-8 -right-8">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center pop-in">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="h-3 bg-slate-900/50 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ease-linear rounded-full ${
                isComplete 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                  : isUrgent 
                  ? 'bg-gradient-to-r from-red-500 to-orange-500' 
                  : 'bg-gradient-to-r from-blue-500 to-purple-500'
              }`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Progress Percentage */}
          <div className="flex justify-between items-center mt-3">
            <span className="text-sm text-slate-400">
              {progress.toFixed(0)}% remaining
            </span>
            <span className="text-sm font-mono text-slate-400">
              {initialTime}s total
            </span>
          </div>
        </div>

        {/* Status Messages */}
        {isComplete && (
          <div className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
            <p className="text-center text-green-400 font-medium">
              ✨ Timer complete! Proceeding to team formation...
            </p>
          </div>
        )}

        {isUrgent && !isComplete && (
          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl animate-pulse">
            <p className="text-center text-red-400 font-medium">
              ⚠️ Last {timeLeft} seconds! Final call for participants
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Timer;