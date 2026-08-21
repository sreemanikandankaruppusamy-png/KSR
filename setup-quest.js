import fs from 'fs';
import path from 'path';

const files = {
  'package.json': JSON.stringify({
    name: 'aptitude-quest',
    private: true,
    version: '1.0.0',
    type: 'module',
    scripts: {
      dev: 'vite',
      build: 'vite build',
      preview: 'vite preview'
    },
    dependencies: {
      phaser: '^3.80.1',
      react: '^18.3.1',
      'react-dom': '^18.3.1'
    },
    devDependencies: {
      '@vitejs/plugin-react': '^4.3.1',
      autoprefixer: '^10.4.19',
      postcss: '^8.4.38',
      tailwindcss: '^3.4.4',
      vite: '^5.3.1'
    }
  }, null, 2),

  'vite.config.js': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
`,

  'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        game: ['"Press Start 2P"', 'monospace', 'sans-serif'],
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};
`,

  'postcss.config.js': `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`,

  'index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Aptitude Quest: The RPG Adventure</title>
  </head>
  <body class="bg-slate-950">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`,

  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

body {
  margin: 0;
  padding: 0;
  background-color: #020617;
  color: #f8fafc;
  font-family: 'Press Start 2P', monospace, sans-serif;
  user-select: none;
  overflow: hidden;
}
`,

  'src/main.jsx': `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`,

  'src/data/lessons.js': `export const lessons = {
  probability_peaks: {
    id: "probability_peaks",
    title: "Probability Peaks",
    topic: "Basic Probability Formula",
    formula: "P(E) = Favorable Outcomes / Total Outcomes",
    explanation: "Probability measures the likelihood of an event occurring between 0 (impossible) and 1 (certain).",
    example: "Tossing a single coin: Total outcomes = {H, T} = 2. Favorable outcome for Heads = 1. Therefore, P(Heads) = 1/2.",
    tips: "⚡ Fast Formula: P(Not E) = 1 - P(E)"
  },
  time_distance_kingdom: {
    id: "time_distance_kingdom",
    title: "Time & Distance Kingdom",
    topic: "Speed, Distance, and Time",
    formula: "Distance = Speed × Time",
    explanation: "To convert km/h to m/s, multiply by 5/18. To convert m/s to km/h, multiply by 18/5.",
    example: "If a knight runs at 72 km/h, in m/s that is 72 × (5/18) = 20 m/s.",
    tips: "⚡ Relative Speed: Same direction = (S1 - S2); Opposite direction = (S1 + S2)"
  },
  permutation_palace: {
    id: "permutation_palace",
    title: "Permutation Palace",
    topic: "Factorials & Order of Arrangements",
    formula: "nPr = n! / (n - r)!",
    explanation: "Permutations matter when order is important. For n distinct items arranged in all positions, total arrangements = n!.",
    example: "Arranging 3 books (A, B, C) on a shelf: 3! = 3 × 2 × 1 = 6 arrangements.",
    tips: "⚡ Repeating letters: Total arrangements of 'ALL' = 3! / 2! = 3."
  }
};
`,

  'src/data/bosses.js': `export const bosses = {
  probability_peaks: {
    id: "probability_peaks",
    name: "Probability Dragon",
    title: "Guardian of Chance",
    regionName: "Probability Peaks",
    maxHp: 500,
    color: 0x8b5cf6,
    rewardSpell: { id: "crit_strike", name: "🔥 Critical Strike", effect: "crit", desc: "Deals 2.5x base damage" },
    nextRegion: "time_distance_kingdom"
  },
  time_distance_kingdom: {
    id: "time_distance_kingdom",
    name: "Speed Warrior",
    title: "Master of Velocity",
    regionName: "Time & Distance Kingdom",
    maxHp: 650,
    color: 0x3b82f6,
    rewardSpell: { id: "time_freeze", name: "❄ Time Freeze", effect: "freeze", desc: "Adds 5s to timer & prevents damage" },
    nextRegion: "permutation_palace"
  },
  permutation_palace: {
    id: "permutation_palace",
    name: "Arrangement King",
    title: "Warlord of Combinatorics",
    regionName: "Permutation Palace",
    maxHp: 800,
    color: 0xec4899,
    rewardSpell: { id: "double_damage", name: "💥 Double Burst", effect: "double", desc: "Next 2 correct hits do double damage" },
    nextRegion: null
  }
};
`,

  'src/data/questions.js': `export const questions = {
  probability_peaks: [
    {
      q: "A single standard 6-sided die is rolled. What is the probability of rolling a prime number (2, 3, 5)?",
      options: ["1/6", "1/3", "1/2", "2/3"],
      answer: 2,
      timeLimit: 12,
      explanation: "Prime numbers on a die are 2, 3, and 5 (3 favorable). Total outcomes = 6. 3/6 = 1/2."
    },
    {
      q: "A card is drawn from a standard deck of 52 cards. What is the probability of drawing a King?",
      options: ["1/13", "1/52", "4/13", "1/26"],
      answer: 0,
      timeLimit: 10,
      explanation: "There are 4 Kings in a deck of 52 cards. 4/52 simplifies to 1/13."
    },
    {
      q: "A bag contains 5 red and 5 blue balls. If one ball is drawn, what is P(Red)?",
      options: ["1/5", "1/2", "1/10", "5/8"],
      answer: 1,
      timeLimit: 8,
      explanation: "Favorable = 5, Total = 10. 5/10 = 1/2."
    }
  ],
  time_distance_kingdom: [
    {
      q: "Convert 90 km/h into meters per second (m/s).",
      options: ["20 m/s", "25 m/s", "30 m/s", "15 m/s"],
      answer: 1,
      timeLimit: 10,
      explanation: "Multiply by 5/18: 90 × (5/18) = 5 × 5 = 25 m/s."
    },
    {
      q: "A car travels 300 km in 5 hours. What is its average speed?",
      options: ["50 km/h", "60 km/h", "75 km/h", "45 km/h"],
      answer: 1,
      timeLimit: 8,
      explanation: "Speed = Distance / Time = 300 / 5 = 60 km/h."
    },
    {
      q: "Two trains run in opposite directions at 40 km/h and 60 km/h. What is their relative speed?",
      options: ["20 km/h", "100 km/h", "2400 km/h", "50 km/h"],
      answer: 1,
      timeLimit: 10,
      explanation: "When moving in opposite directions, relative speed = S1 + S2 = 40 + 60 = 100 km/h."
    }
  ],
  permutation_palace: [
    {
      q: "What is the value of 5! (5 factorial)?",
      options: ["24", "60", "120", "720"],
      answer: 2,
      timeLimit: 8,
      explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120."
    },
    {
      q: "In how many different ways can the letters in the word 'MATH' be arranged?",
      options: ["12", "24", "16", "64"],
      answer: 1,
      timeLimit: 10,
      explanation: "'MATH' has 4 distinct letters. Arrangements = 4! = 4 × 3 × 2 × 1 = 24."
    },
    {
      q: "How many 2-digit numbers can be formed from digits 1, 2, 3 without repetition?",
      options: ["6", "9", "3", "8"],
      answer: 0,
      timeLimit: 10,
      explanation: "3P2 = 3! / (3-2)! = 6 / 1 = 6."
    }
  ]
};
`,

  'src/game/EventBus.js': `import Phaser from 'phaser';
export const EventBus = new Phaser.Events.EventEmitter();
`,

  'src/game/scenes/BootScene.js': `import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    const gfx = this.make.graphics({ x: 0, y: 0, add: false });
    gfx.fillStyle(0x06b6d4, 1);
    gfx.fillRect(2, 2, 24, 24);
    gfx.fillStyle(0xfef08a, 1);
    gfx.fillRect(8, 6, 12, 4);
    gfx.generateTexture('player', 28, 28);

    gfx.clear();
    gfx.fillStyle(0xef4444, 1);
    gfx.fillRect(2, 2, 40, 40);
    gfx.fillStyle(0xffffff, 1);
    gfx.fillRect(10, 10, 6, 6);
    gfx.fillRect(28, 10, 6, 6);
    gfx.generateTexture('boss', 44, 44);

    gfx.clear();
    gfx.fillStyle(0xa855f7, 0.7);
    gfx.fillCircle(16, 16, 16);
    gfx.generateTexture('portal', 32, 32);
  }

  create() {
    this.scene.start('WorldScene');
  }
}
`,

  'src/game/scenes/WorldScene.js': `import Phaser from 'phaser';
import { EventBus } from '../EventBus';

export default class WorldScene extends Phaser.Scene {
  constructor() {
    super('WorldScene');
  }

  create() {
    this.cameras.main.setBackgroundColor('#0f172a');

    const regions = [
      { key: 'probability_peaks', name: 'Probability Peaks', x: 200, y: 150, color: 0x8b5cf6 },
      { key: 'time_distance_kingdom', name: 'Time & Distance Kingdom', x: 600, y: 220, color: 0x3b82f6 },
      { key: 'permutation_palace', name: 'Permutation Palace', x: 380, y: 460, color: 0xec4899 }
    ];

    this.zones = this.physics.add.staticGroup();

    regions.forEach(region => {
      const ring = this.add.circle(region.x, region.y, 48, region.color, 0.25);
      ring.setStrokeStyle(2, region.color);
      
      this.tweens.add({
        targets: ring,
        scale: 1.15,
        alpha: 0.5,
        yoyo: true,
        repeat: -1,
        duration: 1200
      });

      this.add.text(region.x, region.y - 56, region.name, {
        fontSize: '11px',
        fontFamily: '"Press Start 2P"',
        color: '#f8fafc',
        align: 'center'
      }).setOrigin(0.5);

      const zone = this.add.zone(region.x, region.y, 80, 80);
      this.physics.world.enable(zone, Phaser.Physics.Arcade.STATIC_BODY);
      zone.regionData = region;
      this.zones.add(zone);
    });

    this.player = this.physics.add.sprite(400, 300, 'player');
    this.player.setCollideWorldBounds(true);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });

    this.physics.add.overlap(this.player, this.zones, (player, zone) => {
      player.setVelocity(0);
      this.scene.pause();
      EventBus.emit('ENTER_REGION_PROMPT', zone.regionData);
    });

    EventBus.on('RESUME_WORLD', () => {
      this.player.setPosition(400, 300);
      this.scene.resume();
    });

    EventBus.on('START_BATTLE_SCENE', (regionData) => {
      this.scene.start('BattleScene', { regionData });
    });
  }

  update() {
    const speed = 180;
    this.player.setVelocity(0);

    if (this.cursors.left.isDown || this.wasd.left.isDown) this.player.setVelocityX(-speed);
    else if (this.cursors.right.isDown || this.wasd.right.isDown) this.player.setVelocityX(speed);

    if (this.cursors.up.isDown || this.wasd.up.isDown) this.player.setVelocityY(-speed);
    else if (this.cursors.down.isDown || this.wasd.down.isDown) this.player.setVelocityY(speed);
  }
}
`,

  'src/game/scenes/BattleScene.js': `import Phaser from 'phaser';
import { EventBus } from '../EventBus';

export default class BattleScene extends Phaser.Scene {
  constructor() {
    super('BattleScene');
  }

  init(data) {
    this.regionData = data.regionData;
  }

  create() {
    this.cameras.main.setBackgroundColor('#050510');

    this.add.text(400, 45, \`BOSS ARENA: \${this.regionData.name.toUpperCase()}\`, {
      fontSize: '13px',
      fontFamily: '"Press Start 2P"',
      color: '#f59e0b'
    }).setOrigin(0.5);

    this.boss = this.add.sprite(400, 180, 'boss').setScale(2.2);
    this.tweens.add({
      targets: this.boss,
      y: 190,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    this.hero = this.add.sprite(200, 320, 'player').setScale(2);

    EventBus.on('PHASER_ATTACK_ANIMATION', this.playAttackAnimation, this);
    EventBus.on('PHASER_BOSS_ATTACK', this.playBossAttackAnimation, this);
    EventBus.on('PHASER_BATTLE_EXIT', () => {
      this.scene.start('WorldScene');
    });
  }

  playAttackAnimation({ isCrit }) {
    this.tweens.add({
      targets: this.hero,
      x: 320,
      duration: 150,
      yoyo: true,
      onYoyo: () => {
        this.boss.setTint(0xffffff);
        this.cameras.main.shake(150, isCrit ? 0.02 : 0.008);
        this.time.delayedCall(100, () => this.boss.clearTint());
      }
    });
  }

  playBossAttackAnimation() {
    this.tweens.add({
      targets: this.boss,
      x: 350,
      duration: 150,
      yoyo: true,
      onYoyo: () => {
        this.hero.setTint(0xef4444);
        this.cameras.main.shake(200, 0.02);
        this.time.delayedCall(150, () => this.hero.clearTint());
      }
    });
  }

  shutdown() {
    EventBus.off('PHASER_ATTACK_ANIMATION', this.playAttackAnimation, this);
    EventBus.off('PHASER_BOSS_ATTACK', this.playBossAttackAnimation, this);
  }
}
`,

  'src/game/gameConfig.js': `import Phaser from 'phaser';
import BootScene from './scenes/BootScene';
import WorldScene from './scenes/WorldScene';
import BattleScene from './scenes/BattleScene';

export const getGameConfig = (parentContainer) => ({
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: parentContainer,
  physics: {
    default: 'arcade',
    arcade: { debug: false }
  },
  scene: [BootScene, WorldScene, BattleScene]
});
`,

  'src/game/PhaserGame.jsx': `import React, { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { getGameConfig } from './gameConfig';

export default function PhaserGame() {
  const gameRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!gameRef.current && containerRef.current) {
      gameRef.current = new Phaser.Game(getGameConfig(containerRef.current));
    }
    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return <div ref={containerRef} className="rounded-xl overflow-hidden border-4 border-slate-700 shadow-2xl" />;
}
`,

  'src/components/Home.jsx': `import React from 'react';

export default function Home({ onStart, onOpenExpo, onHowToPlay }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-900/90 border-4 border-amber-500 rounded-2xl max-w-xl text-center shadow-2xl backdrop-blur-md">
      <div className="text-amber-400 text-3xl font-extrabold mb-2 tracking-wider drop-shadow-md">
        APTITUDE QUEST
      </div>
      <div className="text-xs text-amber-200 uppercase tracking-widest mb-8">
        The RPG Adventure
      </div>

      <div className="space-y-4 w-full">
        <button
          onClick={onStart}
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-sm rounded border-2 border-emerald-300 transition-transform active:scale-95 shadow-lg"
        >
          ⚔ START ADVENTURE
        </button>

        <button
          onClick={onOpenExpo}
          className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white text-sm rounded border-2 border-amber-300 transition-transform active:scale-95 shadow-lg"
        >
          ⚡ EXPO DEMO MODE
        </button>

        <button
          onClick={onHowToPlay}
          className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded border border-slate-600 transition-transform"
        >
          📖 HOW TO PLAY
        </button>
      </div>

      <div className="mt-8 text-[9px] text-slate-400 leading-relaxed">
        WASD / Arrow Keys to Move • Defeat Bosses via Aptitude Mastery • Earn Spell Cards
      </div>
    </div>
  );
}
`,

  'src/components/HUD.jsx': `import React from 'react';

export default function HUD({ player, activeSpell, onUseSpell }) {
  return (
    <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none z-30">
      <div className="bg-slate-900/90 border-2 border-slate-700 p-3 rounded-lg pointer-events-auto shadow-lg">
        <div className="text-[10px] text-amber-400 mb-1">HERO LVL {player.level}</div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[9px] text-slate-300">HP</span>
          <div className="w-36 h-3 bg-slate-800 rounded border border-slate-600 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: \`\${Math.max(0, (player.hp / 100) * 100)}%\` }}
            />
          </div>
          <span className="text-[9px] text-slate-300">{player.hp}/100</span>
        </div>
        <div className="text-[10px] text-slate-300">SCORE: {player.score}</div>
      </div>

      <div className="bg-slate-900/90 border-2 border-slate-700 p-3 rounded-lg pointer-events-auto flex flex-col items-end shadow-lg">
        <span className="text-[9px] text-amber-400 mb-1">SPELL INVENTORY</span>
        <div className="flex gap-2">
          {player.spellCards.length === 0 ? (
            <span className="text-[8px] text-slate-500">Defeat bosses to unlock</span>
          ) : (
            player.spellCards.map((spell) => (
              <button
                key={spell.id}
                onClick={() => onUseSpell(spell)}
                className={\`px-2 py-1 text-[8px] rounded border transition-all \${
                  activeSpell?.id === spell.id
                    ? 'bg-amber-500 text-black border-white animate-pulse-fast'
                    : 'bg-indigo-900 hover:bg-indigo-700 text-indigo-100 border-indigo-500'
                }\`}
              >
                {spell.name}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
`,

  'src/components/LessonModal.jsx': `import React from 'react';

export default function LessonModal({ lesson, onStartBattle, onSkip }) {
  if (!lesson) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border-4 border-indigo-500 rounded-xl max-w-xl w-full p-6 text-slate-100 shadow-2xl">
        <div className="text-xs text-indigo-400 mb-1">PRE-BOSS MINI-LESSON</div>
        <h2 className="text-lg text-amber-400 font-bold mb-4">{lesson.title}</h2>

        <div className="bg-slate-950 p-4 rounded border border-slate-800 mb-4">
          <div className="text-[10px] text-slate-400 mb-1 uppercase">Core Concept:</div>
          <div className="text-xs font-bold text-emerald-400 mb-2">{lesson.topic}</div>
          <div className="text-xs bg-slate-900 p-2 rounded text-amber-300 font-mono text-center mb-3">
            {lesson.formula}
          </div>
          <p className="text-[10px] text-slate-300 leading-relaxed mb-2">{lesson.explanation}</p>
          <div className="text-[10px] text-slate-400 italic bg-slate-900/50 p-2 rounded">
            Example: {lesson.example}
          </div>
        </div>

        <div className="text-[9px] text-amber-300 bg-amber-950/40 border border-amber-800 p-2 rounded mb-6">
          {lesson.tips}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onStartBattle}
            className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded border border-emerald-300 transition-transform active:scale-95"
          >
            ENTER BATTLE
          </button>
          <button
            onClick={onSkip}
            className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] rounded border border-slate-600"
          >
            SKIP TO BOSS
          </button>
        </div>
      </div>
    </div>
  );
}
`,

  'src/components/QuestionCard.jsx': `import React, { useState, useEffect } from 'react';

export default function QuestionCard({ question, boss, onAnswer, timerFrozen }) {
  const [timeLeft, setTimeLeft] = useState(question.timeLimit);
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    setTimeLeft(question.timeLimit);
    setSelectedIdx(null);
  }, [question]);

  useEffect(() => {
    if (timerFrozen) return;
    if (timeLeft <= 0) {
      onAnswer(false, 0);
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, timerFrozen]);

  const handleSelect = (idx) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    const isCorrect = idx === question.answer;
    setTimeout(() => {
      onAnswer(isCorrect, timeLeft);
    }, 400);
  };

  return (
    <div className="bg-slate-950/95 border-2 border-amber-500/80 rounded-xl p-4 w-full max-w-xl mx-auto shadow-2xl text-left">
      <div className="flex justify-between items-center mb-3">
        <span className="text-[10px] text-amber-400">TARGET: {boss.name.toUpperCase()}</span>
        <span className={\`text-[10px] \${timeLeft <= 3 ? 'text-red-500 animate-ping' : 'text-slate-300'}\`}>
          ⏳ {timeLeft}s {timerFrozen && '(FREEZE)'}
        </span>
      </div>

      <div className="text-xs text-slate-100 font-semibold mb-4 leading-relaxed bg-slate-900 p-3 rounded border border-slate-800">
        {question.q}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {question.options.map((opt, i) => {
          let btnStyle = "bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800";
          if (selectedIdx !== null) {
            if (i === question.answer) btnStyle = "bg-emerald-700 border-emerald-400 text-white";
            else if (i === selectedIdx) btnStyle = "bg-red-700 border-red-400 text-white";
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={selectedIdx !== null}
              className={\`p-2 text-[10px] text-left rounded border transition-all \${btnStyle}\`}
            >
              <span className="text-amber-400 mr-2">{String.fromCharCode(65 + i)})</span>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}
`,

  'src/components/ExpoQuickJump.jsx': `import React from 'react';
import { bosses } from '../data/bosses';

export default function ExpoQuickJump({ isOpen, onClose, onSelectExpoOption }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border-4 border-amber-500 rounded-xl max-w-lg w-full p-6 text-slate-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold text-amber-400">⚡ EXPO QUICK JUMP</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-xs">✕</button>
        </div>

        <div className="text-[10px] text-slate-400 mb-4">
          Judge fast-track mode: instant jump into lessons or mini-boss tests.
        </div>

        <div className="space-y-4">
          {Object.values(bosses).map((boss) => (
            <div key={boss.id} className="p-3 bg-slate-950 rounded border border-slate-800 flex justify-between items-center">
              <div>
                <div className="text-xs text-slate-200 font-bold">{boss.regionName}</div>
                <div className="text-[8px] text-amber-300">Boss: {boss.name}</div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onSelectExpoOption(boss.id, 'lesson')}
                  className="px-2 py-1 bg-indigo-700 hover:bg-indigo-600 text-[8px] rounded text-white"
                >
                  30s Lesson
                </button>
                <button
                  onClick={() => onSelectExpoOption(boss.id, 'boss')}
                  className="px-2 py-1 bg-red-700 hover:bg-red-600 text-[8px] rounded text-white"
                >
                  Mini Boss
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
`,

  'src/App.jsx': `import React, { useState, useEffect } from 'react';
import PhaserGame from './game/PhaserGame';
import Home from './components/Home';
import HUD from './components/HUD';
import LessonModal from './components/LessonModal';
import QuestionCard from './components/QuestionCard';
import ExpoQuickJump from './components/ExpoQuickJump';
import { EventBus } from './game/EventBus';

import { lessons } from './data/lessons';
import { bosses } from './data/bosses';
import { questions } from './data/questions';

export default function App() {
  const [gameState, setGameState] = useState('HOME');
  const [activeRegion, setActiveRegion] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [isExpoOpen, setIsExpoOpen] = useState(false);

  const [player, setPlayer] = useState(() => {
    const saved = localStorage.getItem('aptitude_quest_save');
    return saved ? JSON.parse(saved) : {
      score: 0,
      level: 1,
      hp: 100,
      unlockedRegions: ['probability_peaks'],
      spellCards: [],
      completedBosses: []
    };
  });

  const [currentBoss, setCurrentBoss] = useState(null);
  const [bossHp, setBossHp] = useState(500);
  const [qIndex, setQIndex] = useState(0);
  const [activeSpell, setActiveSpell] = useState(null);
  const [timerFrozen, setTimerFrozen] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');

  useEffect(() => {
    localStorage.setItem('aptitude_quest_save', JSON.stringify(player));
  }, [player]);

  useEffect(() => {
    const handleRegionPrompt = (regionData) => {
      setActiveRegion(regionData);
      setActiveLesson(lessons[regionData.key]);
      setGameState('LESSON');
    };

    EventBus.on('ENTER_REGION_PROMPT', handleRegionPrompt);
    return () => EventBus.off('ENTER_REGION_PROMPT', handleRegionPrompt);
  }, []);

  const startBattleForRegion = (regionKey) => {
    const bossData = bosses[regionKey];
    setCurrentBoss(bossData);
    setBossHp(bossData.maxHp);
    setQIndex(0);
    setActiveSpell(null);
    setTimerFrozen(false);
    setFeedbackText('');
    setGameState('BATTLE');

    EventBus.emit('START_BATTLE_SCENE', {
      key: regionKey,
      name: bossData.regionName
    });
  };

  const handleAnswer = (isCorrect, secondsLeft) => {
    const activeQuestions = questions[currentBoss.id] || questions['probability_peaks'];
    const currentQ = activeQuestions[qIndex];

    if (isCorrect) {
      let multiplier = secondsLeft > (currentQ.timeLimit / 2) ? 2 : 1;
      let baseDamage = 120;
      let isCrit = multiplier > 1;

      if (activeSpell?.effect === 'crit') {
        multiplier *= 2.5;
        isCrit = true;
        setActiveSpell(null);
      } else if (activeSpell?.effect === 'double') {
        multiplier *= 2;
        setActiveSpell(null);
      }

      const finalDamage = Math.round(baseDamage * multiplier);
      const newBossHp = Math.max(0, bossHp - finalDamage);
      setBossHp(newBossHp);
      setFeedbackText(\`+\${finalDamage} DMG! \${isCrit ? 'CRITICAL STRIKE!' : 'HIT!'}\`);

      setPlayer((prev) => ({
        ...prev,
        score: prev.score + (100 * multiplier)
      }));

      EventBus.emit('PHASER_ATTACK_ANIMATION', { isCrit });

      if (newBossHp <= 0) {
        handleBossDefeated();
        return;
      }
    } else {
      const damageTaken = 20;
      const nextHp = Math.max(0, player.hp - damageTaken);
      setPlayer((prev) => ({ ...prev, hp: nextHp }));
      setFeedbackText(\`WRONG! \${currentQ.explanation}\`);

      EventBus.emit('PHASER_BOSS_ATTACK', {});

      if (nextHp <= 0) {
        setGameState('GAMEOVER');
        return;
      }
    }

    setTimeout(() => {
      setFeedbackText('');
      setQIndex((prev) => (prev + 1) % activeQuestions.length);
    }, 1400);
  };

  const handleBossDefeated = () => {
    const reward = currentBoss.rewardSpell;
    const nextRegion = currentBoss.nextRegion;

    setPlayer((prev) => ({
      ...prev,
      level: prev.level + 1,
      score: prev.score + 500,
      hp: 100,
      spellCards: prev.spellCards.some((s) => s.id === reward.id) ? prev.spellCards : [...prev.spellCards, reward],
      completedBosses: [...new Set([...prev.completedBosses, currentBoss.id])],
      unlockedRegions: nextRegion ? [...new Set([...prev.unlockedRegions, nextRegion])] : prev.unlockedRegions
    }));

    setGameState('VICTORY');
  };

  const useSpell = (spell) => {
    if (activeSpell?.id === spell.id) return;
    setActiveSpell(spell);

    if (spell.effect === 'freeze') {
      setTimerFrozen(true);
      setTimeout(() => setTimerFrozen(false), 5000);
    }
  };

  const returnToWorld = () => {
    setGameState('OVERWORLD');
    EventBus.emit('PHASER_BATTLE_EXIT');
  };

  return (
    <div className="relative w-screen h-screen bg-slate-950 flex flex-col items-center justify-center font-game overflow-hidden">
      <header className="absolute top-2 w-full flex justify-between px-6 z-20 pointer-events-none">
        <span className="text-[10px] text-amber-500 font-bold">APTITUDE QUEST</span>
        <button
          onClick={() => setIsExpoOpen(true)}
          className="pointer-events-auto px-2 py-1 bg-amber-600 hover:bg-amber-500 text-[8px] rounded border border-amber-300 text-white"
        >
          ⚡ EXPO JUMP
        </button>
      </header>

      <div className="relative">
        <PhaserGame />

        {(gameState === 'OVERWORLD' || gameState === 'BATTLE') && (
          <HUD player={player} activeSpell={activeSpell} onUseSpell={useSpell} />
        )}

        {gameState === 'HOME' && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 z-30">
            <Home
              onStart={() => setGameState('OVERWORLD')}
              onOpenExpo={() => setIsExpoOpen(true)}
              onHowToPlay={() => alert("Explore the overworld map with WASD/Arrows. Visit each zone, learn aptitude tricks, answer questions quickly to deal critical damage, and earn spell cards!")}
            />
          </div>
        )}

        {gameState === 'BATTLE' && currentBoss && (
          <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 z-30">
            <div className="w-full max-w-sm mx-auto bg-slate-900/90 border-2 border-red-500 p-2 rounded-lg pointer-events-auto">
              <div className="flex justify-between text-[9px] text-red-300 mb-1">
                <span>{currentBoss.name.toUpperCase()}</span>
                <span>{bossHp} / {currentBoss.maxHp} HP</span>
              </div>
              <div className="w-full h-3 bg-slate-800 rounded overflow-hidden">
                <div
                  className="h-full bg-red-600 transition-all duration-300"
                  style={{ width: \`\${(bossHp / currentBoss.maxHp) * 100}%\` }}
                />
              </div>
            </div>

            {feedbackText && (
              <div className="text-center text-[10px] text-amber-300 bg-slate-950/90 py-1 px-4 rounded border border-amber-500/50 mx-auto animate-bounce">
                {feedbackText}
              </div>
            )}

            <div className="pointer-events-auto">
              <QuestionCard
                question={(questions[currentBoss.id] || questions['probability_peaks'])[qIndex]}
                boss={currentBoss}
                onAnswer={handleAnswer}
                timerFrozen={timerFrozen}
              />
            </div>
          </div>
        )}

        {gameState === 'VICTORY' && (
          <div className="absolute inset-0 bg-black/85 flex items-center justify-center p-6 z-40">
            <div className="bg-slate-900 border-4 border-emerald-500 rounded-xl p-6 text-center max-w-md">
              <div className="text-2xl text-amber-400 mb-2">VICTORY!</div>
              <div className="text-xs text-slate-200 mb-4">{currentBoss.name} Defeated!</div>
              <div className="text-[10px] text-emerald-400 mb-4">
                Unlocked Spell: {currentBoss.rewardSpell.name}
              </div>
              <button
                onClick={returnToWorld}
                className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded border border-emerald-300"
              >
                RETURN TO OVERWORLD
              </button>
            </div>
          </div>
        )}

        {gameState === 'GAMEOVER' && (
          <div className="absolute inset-0 bg-black/90 flex items-center justify-center p-6 z-40">
            <div className="bg-slate-900 border-4 border-red-600 rounded-xl p-6 text-center max-w-md">
              <div className="text-2xl text-red-500 mb-2">DEFEATED</div>
              <div className="text-xs text-slate-300 mb-6">Your HP reached 0. Review the formula and try again!</div>
              <button
                onClick={() => {
                  setPlayer((prev) => ({ ...prev, hp: 100 }));
                  returnToWorld();
                }}
                className="w-full py-2 bg-red-600 hover:bg-red-500 text-white text-xs rounded border border-red-300"
              >
                RESPAWN AT CAMP
              </button>
            </div>
          </div>
        )}
      </div>

      {gameState === 'LESSON' && (
        <LessonModal
          lesson={activeLesson}
          onStartBattle={() => startBattleForRegion(activeRegion.key)}
          onSkip={() => startBattleForRegion(activeRegion.key)}
        />
      )}

      <ExpoQuickJump
        isOpen={isExpoOpen}
        onClose={() => setIsExpoOpen(false)}
        onSelectExpoOption={(regionKey, type) => {
          setIsExpoOpen(false);
          setActiveRegion({ key: regionKey });
          if (type === 'lesson') {
            setActiveLesson(lessons[regionKey]);
            setGameState('LESSON');
          } else {
            startBattleForRegion(regionKey);
          }
        }}
      />
    </div>
  );
}
`
};

const baseDir = path.resolve('./aptitude-quest');

for (const [relPath, content] of Object.entries(files)) {
  const fullPath = path.join(baseDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content.trimStart(), 'utf8');
}

console.log('Project files created in ./aptitude-quest');