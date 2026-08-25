import React from 'react';
import CharacterCard from './CharacterCard';
import ActionMenu from './ActionMenu';
import CombatLog from './CombatLog';
import { useBattle } from '../state/battleState';

const BattleArena: React.FC = () => {
  const { player, enemy, log, winner, resetBattle, isPlayerTurn } = useBattle();

  return (
    <div className="battle-arena">
      <div className="turn-banner">
        {winner ? (
          <div className={`winner-announcement ${winner}`}>
            <span>{winner === 'player' ? '🎉 VICTORY! 🎉' : '💀 DEFEAT! 💀'}</span>
            <button className="reset-button" onClick={resetBattle}>
              Play Again 🔄
            </button>
          </div>
        ) : (
          <div className={`turn-indicator ${isPlayerTurn ? 'player-turn' : 'enemy-turn'}`}>
            {isPlayerTurn ? '⚡ Your Turn!' : '⌛ Enemy is thinking...'}
          </div>
        )}
      </div>

      <div className="characters">
        <CharacterCard character={player} position="left" />
        <div className="vs-badge">VS</div>
        <CharacterCard character={enemy} position="right" />
      </div>

      <ActionMenu />
      <CombatLog entries={log} />
    </div>
  );
};

export default BattleArena;
