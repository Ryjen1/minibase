"use client";

import { motion } from "framer-motion";

type ScoreEntry = {
    address: string;
    score: number;
    rank: number;
};

// Mock data
const MOCK_SCORES: ScoreEntry[] = [
    { address: "0x123...abc", score: 2500, rank: 1 },
    { address: "0x456...def", score: 2100, rank: 2 },
    { address: "0x789...ghi", score: 1800, rank: 3 },
    { address: "0xabc...jkl", score: 1200, rank: 4 },
    { address: "You", score: 0, rank: -1 },
];

export default function Leaderboard() {
    return (
        <div className="w-full max-w-md bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span>🏆</span> Leaderboard
            </h3>

            <div className="flex flex-col gap-2">
                {MOCK_SCORES.map((entry, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`flex justify-between items-center p-3 rounded-lg ${entry.rank === 1 ? "bg-yellow-500/20 border border-yellow-500/50" :
                                entry.rank === 2 ? "bg-gray-400/20" :
                                    entry.rank === 3 ? "bg-orange-700/20" :
                                        "bg-white/5"
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <span className={`font-mono font-bold w-6 text-center ${entry.rank <= 3 ? "text-white" : "text-gray-500"
                                }`}>
                                {entry.rank > 0 ? `#${entry.rank}` : "-"}
                            </span>
                            <span className="text-sm font-medium text-gray-200">
                                {entry.address}
                            </span>
                        </div>
                        <span className="font-bold text-blue-400">
                            {entry.score}
                        </span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
