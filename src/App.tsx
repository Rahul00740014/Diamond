import React, { useState } from 'react';
import { HeroDiamondBackdrop } from './components/BrandArtwork';
import { PlayerLoginCard } from './components/PlayerLoginCard';
import { GAMES } from './data/catalog';
import { PlayerAccount } from './types/topup';

export default function App() {
  const [player, setPlayer] = useState<PlayerAccount | null>(null);
  const selectedGame = GAMES[0];

  return (
    <main className="min-h-screen relative overflow-hidden bg-[#090D16] flex items-center justify-center p-4 sm:p-6">
      <HeroDiamondBackdrop />

      <div className="relative z-10 w-full max-w-[440px]">
        <PlayerLoginCard
          selectedGame={selectedGame}
          player={player}
          currency="USD"
          onLogin={(acc) => setPlayer(acc)}
          onLogout={() => setPlayer(null)}
          onQuickTopup={(tier) => {
            setPlayer((prev) =>
              prev ? { ...prev, currentBalance: prev.currentBalance + tier.diamonds } : null
            );
          }}
        />
      </div>
    </main>
  );
}
