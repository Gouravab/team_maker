import React from 'react';

const SectionHeading = ({ title, subtitle, icon }) => {
  return (
    <div className="flex items-start gap-3">
      {icon && (
        <div className="p-2 bg-blue-500/20 rounded-xl flex-shrink-0">
          {icon}
        </div>
      )}
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">{title}</h2>
        {subtitle && <p className="text-slate-400 text-sm">{subtitle}</p>}
      </div>
    </div>
  );
};

export default SectionHeading;