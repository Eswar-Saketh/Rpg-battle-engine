import React from 'react';
import './index.css';
import BattleArena from './components/BattleArena';
import { BattleProvider } from './state/battleState';

const App: React.FC = () => {
  return (
    <BattleProvider>
      <div className="app-container">
        <h1 className="app-title">RPG Battle Engine</h1>
        <BattleArena />
      </div>
    </BattleProvider>
  );
};

export default App;
