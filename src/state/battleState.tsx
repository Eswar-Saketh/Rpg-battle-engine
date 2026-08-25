import React, { createContext, useContext, useState } from 'react';

export interface Character {
  name: string;
  avatar: string;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  attack: number;
  defense: number;
  level: number;
}

export interface CombatLogEntry {
  id: string;
  text: string;
  type: 'player' | 'enemy' | 'heal' | 'system' | 'critical';
  timestamp: string;
}

interface BattleContextType {
  player: Character;
  enemy: Character;
  log: CombatLogEntry[];
  isPlayerTurn: boolean;
  winner: 'player' | 'enemy' | null;
  attack: () => void;
  defend: () => void;
  magic: () => void;
  useItem: () => void;
  resetBattle: () => void;
}

const initialPlayer: Character = {
  name: 'Hero Valerius',
  avatar: '⚔️',
  hp: 120,
  maxHp: 120,
  mp: 40,
  maxMp: 40,
  attack: 25,
  defense: 8,
  level: 5,
};

const initialEnemy: Character = {
  name: 'Shadow Dragon',
  avatar: '🐉',
  hp: 180,
  maxHp: 180,
  mp: 50,
  maxMp: 50,
  attack: 22,
  defense: 5,
  level: 6,
};

const BattleContext = createContext<BattleContextType | undefined>(undefined);

export const BattleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [player, setPlayer] = useState<Character>(initialPlayer);
  const [enemy, setEnemy] = useState<Character>(initialEnemy);
  const [log, setLog] = useState<CombatLogEntry[]>([
    {
      id: '1',
      text: 'A wild Shadow Dragon appears! Prepare for battle!',
      type: 'system',
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [isPlayerTurn, setIsPlayerTurn] = useState<boolean>(true);
  const [winner, setWinner] = useState<'player' | 'enemy' | null>(null);

  const addLog = (text: string, type: CombatLogEntry['type']) => {
    setLog((prev) => [
      {
        id: Math.random().toString(36).substring(2, 9),
        text,
        type,
        timestamp: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
  };

  const enemyTurn = (currentPlayerHp: number) => {
    setTimeout(() => {
      const isCritical = Math.random() < 0.2;
      const baseDamage = Math.max(5, enemy.attack - player.defense + Math.floor(Math.random() * 6));
      const damage = isCritical ? Math.floor(baseDamage * 1.5) : baseDamage;

      const newPlayerHp = Math.max(0, currentPlayerHp - damage);
      setPlayer((prev) => ({ ...prev, hp: newPlayerHp }));

      if (isCritical) {
        addLog(`CRITICAL HIT! Shadow Dragon strikes for ${damage} damage!`, 'critical');
      } else {
        addLog(`Shadow Dragon attacks ${player.name} for ${damage} damage.`, 'enemy');
      }

      if (newPlayerHp <= 0) {
        setWinner('enemy');
        addLog(`${player.name} has been defeated! Battle Over.`, 'system');
      } else {
        setIsPlayerTurn(true);
      }
    }, 800);
  };

  const attack = () => {
    if (!isPlayerTurn || winner) return;

    setIsPlayerTurn(false);
    const isCritical = Math.random() < 0.25;
    const baseDamage = Math.max(5, player.attack - enemy.defense + Math.floor(Math.random() * 8));
    const damage = isCritical ? Math.floor(baseDamage * 1.5) : baseDamage;

    const newEnemyHp = Math.max(0, enemy.hp - damage);
    setEnemy((prev) => ({ ...prev, hp: newEnemyHp }));

    if (isCritical) {
      addLog(`CRITICAL SLASH! ${player.name} deals ${damage} damage to ${enemy.name}!`, 'critical');
    } else {
      addLog(`${player.name} strikes ${enemy.name} for ${damage} damage.`, 'player');
    }

    if (newEnemyHp <= 0) {
      setWinner('player');
      addLog(`Victory! ${enemy.name} has been slain!`, 'system');
    } else {
      enemyTurn(player.hp);
    }
  };

  const defend = () => {
    if (!isPlayerTurn || winner) return;

    setIsPlayerTurn(false);
    addLog(`${player.name} takes a defensive stance!`, 'player');

    setTimeout(() => {
      const damage = Math.max(2, Math.floor((enemy.attack - player.defense) * 0.4));
      const newPlayerHp = Math.max(0, player.hp - damage);
      setPlayer((prev) => ({ ...prev, hp: newPlayerHp }));
      addLog(`Shadow Dragon attacks, but ${player.name} blocks and takes only ${damage} damage!`, 'enemy');

      if (newPlayerHp <= 0) {
        setWinner('enemy');
        addLog(`${player.name} was defeated!`, 'system');
      } else {
        setIsPlayerTurn(true);
      }
    }, 800);
  };

  const magic = () => {
    if (!isPlayerTurn || winner) return;
    if (player.mp < 10) {
      addLog(`Not enough Mana! (Requires 10 MP)`, 'system');
      return;
    }

    setIsPlayerTurn(false);
    setPlayer((prev) => ({ ...prev, mp: prev.mp - 10 }));
    const damage = Math.floor(player.attack * 1.8 + Math.random() * 10);
    const newEnemyHp = Math.max(0, enemy.hp - damage);
    setEnemy((prev) => ({ ...prev, hp: newEnemyHp }));

    addLog(`✨ Fireball! ${player.name} unleashes magic dealing ${damage} elemental damage!`, 'critical');

    if (newEnemyHp <= 0) {
      setWinner('player');
      addLog(`Victory! ${enemy.name} was obliterated!`, 'system');
    } else {
      enemyTurn(player.hp);
    }
  };

  const useItem = () => {
    if (!isPlayerTurn || winner) return;

    setIsPlayerTurn(false);
    const healAmount = 35;
    const manaAmount = 15;
    const newHp = Math.min(player.maxHp, player.hp + healAmount);
    const newMp = Math.min(player.maxMp, player.mp + manaAmount);

    setPlayer((prev) => ({ ...prev, hp: newHp, mp: newMp }));
    addLog(`🧪 Potion used! Restored ${healAmount} HP and ${manaAmount} MP.`, 'heal');

    enemyTurn(newHp);
  };

  const resetBattle = () => {
    setPlayer(initialPlayer);
    setEnemy(initialEnemy);
    setWinner(null);
    setIsPlayerTurn(true);
    setLog([
      {
        id: '1',
        text: 'A new challenger appears! Battle reset!',
        type: 'system',
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  return (
    <BattleContext.Provider
      value={{
        player,
        enemy,
        log,
        isPlayerTurn,
        winner,
        attack,
        defend,
        magic,
        useItem,
        resetBattle,
      }}
    >
      {children}
    </BattleContext.Provider>
  );
};

export const useBattle = () => {
  const context = useContext(BattleContext);
  if (!context) {
    throw new Error('useBattle must be used within a BattleProvider');
  }
  return context;
};
