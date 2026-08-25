import React from 'react';
import type { Character } from '../state/battleState';
import HealthBar from './HealthBar';

interface CharacterCardProps {
  character: Character;
  position: 'left' | 'right';
}

const CharacterCard: React.FC<CharacterCardProps> = ({ character, position }) => {
  const isFainted = character.hp <= 0;

  return (
    <div className={`character-card ${position} ${isFainted ? 'fainted' : ''}`}>
      <div className="avatar-container">
        <span className="character-avatar">{character.avatar}</span>
        {isFainted && <span className="fainted-badge">KO</span>}
      </div>
      <div className="character-info">
        <div className="character-header">
          <h3 className="character-name">{character.name}</h3>
          <span className="character-level">Lvl {character.level}</span>
        </div>
        <HealthBar current={character.hp} max={character.maxHp} label="HP" type="hp" />
        <HealthBar current={character.mp} max={character.maxMp} label="MP" type="mp" />
        <div className="character-stats">
          <span>ATK: {character.attack}</span>
          <span>DEF: {character.defense}</span>
        </div>
      </div>
    </div>
  );
};

export default CharacterCard;
