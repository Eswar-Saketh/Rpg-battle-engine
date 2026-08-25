import React from 'react';
import type { CombatLogEntry } from '../state/battleState';

interface CombatLogProps {
  entries: CombatLogEntry[];
}

const CombatLog: React.FC<CombatLogProps> = ({ entries }) => {
  return (
    <div className="combat-log">
      <div className="log-header">
        <h4>📜 Combat Log</h4>
      </div>
      <div className="log-list">
        {entries.map((entry) => (
          <div key={entry.id} className={`log-entry ${entry.type}`}>
            <span className="log-time">[{entry.timestamp}]</span>
            <span className="log-text">{entry.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CombatLog;
