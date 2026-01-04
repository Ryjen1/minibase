"use client";

import { useState } from "react";
import Game from "@/components/Game";
import { motion } from "framer-motion";
import WalletProvider from "@/components/WalletProvider";
import AuthButton from "@/components/AuthButton";
import { useWriteContract, useAccount } from "wagmi";
import { CONTRACT_ADDRESS, CONTRACT_ABI } from "@/lib/contract";

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [lastScore, setLastScore] = useState<number | null>(null);

  const { writeContractAsync } = useWriteContract();
  const { isConnected } = useAccount();

  const handleGameOver = async (score: number) => {
    setIsPlaying(false);
    setLastScore(score);

    if (isConnected && score > 0) {
      try {
        await writeContractAsync({
          address: CONTRACT_ADDRESS,
          abi: CONTRACT_ABI,
          functionName: "submitScore",
          args: [BigInt(score)],
        });
        console.log("Score submitted!");
      } catch (e) {
        console.error("Error submitting score:", e);
      }
    }
  };

  return (
    <WalletProvider>
      <div className="min-h-screen bg-premium flex flex-col items-center justify-center p-4">
        <header className="absolute top-0 w-full p-4 flex justify-between items-center z-10">
          <h1 className="text-2xl font-bold text-white tracking-tighter">
            COLOR<span className="text-blue-400">MATCH</span>
          </h1>
          <AuthButton />
        </header>

        <main className="w-full flex flex-col items-center relative z-0">
          {!isPlaying ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-6 text-center"
            >
              <div className="text-6xl mb-4">🎨</div>
              <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                CHROMATIC CLASH
              </h1>
              <p className="text-blue-100/80 text-lg max-w-md">
                Test your reflexes. Match the colors. Top the leaderboard on Base.
              </p>

              {lastScore !== null && (
                <div className="bg-white/10 p-4 rounded-xl backdrop-blur-md border border-white/10 w-full">
                  <p className="text-sm text-gray-400">Last Score</p>
                  <p className="text-3xl font-bold text-white">{lastScore}</p>
                  <button className="mt-2 text-sm text-blue-400 hover:text-blue-300">
                    Submit to Leaderboard &rarr;
                  </button>
                </div>
              )}

              <button
                onClick={() => setIsPlaying(true)}
                className="mt-8 px-8 py-4 bg-white text-blue-900 font-bold text-xl rounded-full shadow-lg hover:scale-105 active:scale-95 transition-transform"
              >
                PLAY NOW
              </button>
            </motion.div>
          ) : (
            <Game onGameOver={handleGameOver} />
          )}
        </main>

        <footer className="absolute bottom-4 text-center text-white/20 text-xs">
          Built on Base Sepolia
        </footer>
      </div>
    </WalletProvider>
  );
}
