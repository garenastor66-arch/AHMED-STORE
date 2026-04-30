import React from 'react';
import { motion } from 'motion/react';
import { Gamepad2 } from 'lucide-react';
import { Game } from '../types';

interface GameGridProps {
  games: Game[];
  onSelectGame: (game: Game) => void;
}

interface GameCardProps {
  game: Game;
  onClick: () => void;
  key?: React.Key;
}

function GameCard({ game, onClick }: GameCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group relative cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/20 to-purple-600/20 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 h-full flex flex-col items-center text-center overflow-hidden">
        <div className={`w-20 h-20 rounded-3xl bg-white/10 flex items-center justify-center overflow-hidden mb-6 shadow-xl border border-white/5 group-hover:bg-white/20 transition-all ${game.color}`}>
          <img src={game.imageUrl} alt={game.name} className="w-full h-full object-cover" />
        </div>
        
        <h3 className="text-xl font-black text-white mb-2 arabic-font leading-tight">{game.nameAr}</h3>
        <p className="text-xs text-neutral-400 font-medium arabic-font leading-relaxed mb-6 italic">{game.description}</p>
        
        <button className="mt-auto w-full py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white transition-all group-hover:bg-indigo-600 group-hover:border-indigo-500 group-hover:shadow-lg group-hover:shadow-indigo-600/20 arabic-font uppercase">
          عرض الباقات
        </button>
      </div>
    </motion.div>
  );
}

export default function GameGrid({ games, onSelectGame }: GameGridProps) {
  return (
    <section id="games" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
      <div className="flex items-center justify-between mb-12">
        <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-bold text-indigo-300 arabic-font uppercase">
          الألعاب المتوفرة ({games.length})
        </div>
        <h2 className="text-2xl font-black text-white arabic-font flex items-center gap-3">
          <Gamepad2 className="text-indigo-400" />
          اختر لعبتك المفضلة
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {games.map((game) => (
          <GameCard 
            key={game.id} 
            game={game} 
            onClick={() => onSelectGame(game)} 
          />
        ))}
      </div>
    </section>
  );
}
