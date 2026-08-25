import React from 'react';
import { useBattle } from '../state/battleState';

const ActionMenu: React.FC = () => {
  const { attack, defend, magic, useItem, isPlayerTurn, winner } = useBattle();

  const isDisabled = !isPlayerTurn || winner !== null;

  return (
    <div className="action-menu">
      <button className="action-button attack" onClick={attack} disabled={isDisabled}>
        ⚔️ Attack
      </button>
      <button className="action-button defend" onClick={defend} disabled={isDisabled}>
        🛡️ Defend
      </button>
      <button className="action-button magic" onClick={magic} disabled={isDisabled}>
        ✨ Magic (10 MP)
      </button>
      <button className="action-button item" onClick={useItem} disabled={isDisabled}>
        🧪 Potion
      </button>
    </div>
  );
};

export default ActionMenu;
