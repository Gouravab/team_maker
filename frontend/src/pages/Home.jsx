import { Link } from 'react-router-dom';
import { Sparkles, Users, Share2, Zap, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const steps = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Create a Room",
      description: "Set up a new room with custom configurations and participant limits."
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: "Share Join Code",
      description: "Get a unique code to share with your participants instantly."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-Time Updates",
      description: "Watch as participants join and data updates live across all devices."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6" />,
      title: "Generate Teams",
      description: "Create perfectly balanced teams with just one click."
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <div className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-12 sm:py-20">
          <div className="max-w-4xl mx-auto text-center fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6 sm:mb-8">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-xs sm:text-sm font-medium text-blue-400">AI-Powered Team Generation</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Auto Team
              </span>
              <br />
              <span className="text-white">Generator</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed">
              Create balanced teams instantly with our intelligent grouping system. 
              Perfect for workshops, events, and team-building activities.
            </p>

            {/* CTA Button */}
            <Link
              to="/create"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-1"
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-base sm:text-lg">Create a Room</span>
            </Link>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="px-4 sm:px-6 py-12 sm:py-20 bg-slate-900/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
                How It Works
              </h2>
              <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
                Four simple steps to create amazing teams
              </p>
            </div>

            {/* Steps Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="fade-in group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="glass-strong rounded-2xl p-6 sm:p-8 h-full hover:bg-white/5 transition-all duration-300 hover:shadow-lg">
                    {/* Icon */}
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                      <div className="text-blue-400 group-hover:text-purple-400 transition-colors">
                        {step.icon}
                      </div>
                    </div>

                    {/* Step Number */}
                    <div className="text-4xl sm:text-5xl font-black text-slate-700 group-hover:text-slate-600 transition-colors mb-3">
                      {String(index + 1).padStart(2, '0')}
                    </div>

                    {/* Content */}
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">
              Ready to create your first room?
            </h3>
            <Link
              to="/create"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30 hover:-translate-y-1"
            >
              <Sparkles className="w-5 h-5" />
              Get Started Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
