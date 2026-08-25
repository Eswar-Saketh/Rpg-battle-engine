import React from 'react';

interface HealthBarProps {
  current: number;
  max: number;
  label?: string;
  type?: 'hp' | 'mp';
}

export const HealthBar: React.FC<HealthBarProps> = ({ current, max, label = 'HP', type = 'hp' }) => {
  const percent = Math.max(0, Math.min(100, (current / max) * 100));
  return (
    <div className={`health-bar-container ${type}-bar`}>
      <div className="bar-header">
        <span className="bar-label">{label}</span>
        <span className="bar-value">{current} / {max}</span>
      </div>
      <div className="health-bar-track">
        <div className="filled" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
};

export default HealthBar;
