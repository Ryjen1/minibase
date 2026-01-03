"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Color = {
    name: string;
    hex: string;
};

const COLORS: Color[] = [
    { name: "Red", hex: "#EF4444" },
    { name: "Blue", hex: "#3B82F6" },
    { name: "Green", hex: "#22C55E" },
    { name: "Yellow", hex: "#EAB308" },
    { name: "Purple", hex: "#A855F7" },
    { name: "Orange", hex: "#F97316" },
];

export default function Game({ onGameOver }: { onGameOver: (score: number) => void }) {
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(5.0);
    const [targetColor, setTargetColor] = useState<Color>(COLORS[0]);
    const [options, setOptions] = useState<Color[]>([]);
    const [gameState, setGameState] = useState<"playing" | "game_over">("playing");

    const generateRound = useCallback(() => {
        const newTarget = COLORS[Math.floor(Math.random() * COLORS.length)];
        const shuffledOptions = [...COLORS]
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);

        if (!shuffledOptions.find((c) => c.name === newTarget.name)) {
            shuffledOptions[0] = newTarget;
        }

        // Shuffle again to hide position
        const finalOptions = shuffledOptions.sort(() => 0.5 - Math.random());

        setTargetColor(newTarget);
        setOptions(finalOptions);
        // Reset time slightly based on difficulty
        setTimeLeft(Math.max(1.5, 5.0 - score * 0.05));
    }, [score]);

    useEffect(() => {
        generateRound();
    }, []);

    useEffect(() => {
        if (gameState !== "playing") return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 0) {
                    clearInterval(timer);
                    setGameState("game_over");
                    onGameOver(score);
                    return 0;
                }
                return prev - 0.1;
            });
        }, 100);

        return () => clearInterval(timer);
    }, [gameState, score, onGameOver]);

    const handleOptionClick = (color: Color) => {
        if (gameState !== "playing") return;

        if (color.name === targetColor.name) {
            setScore((prev) => prev + 1);
            generateRound();
        } else {
            setGameState("game_over");
            onGameOver(score);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center w-full max-w-md p-4 bg-white/10 backdrop-blur-md rounded-2xl shadow-xl">
            <div className="flex justify-between w-full mb-4">
                <div className="text-xl font-bold text-white">Score: {score}</div>
                <div className="text-xl font-bold text-white">Time: {timeLeft.toFixed(1)}s</div>
            </div>

            <div className="mb-8 text-center">
                <h2 className="text-3xl font-black" style={{ color: targetColor.hex }}>
                    {targetColor.name}
                </h2>
                <p className="text-gray-300 text-sm mt-2">Tap the matching color!</p>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
                {options.map((color, idx) => (
                    <motion.button
                        key={`${color.name}-${idx}`}
                        whileTap={{ scale: 0.95 }}
                        className="h-24 rounded-xl shadow-lg border-2 border-transparent hover:border-white/50 transition-all"
                        style={{ backgroundColor: color.hex }}
                        onClick={() => handleOptionClick(color)}
                    />
                ))}
            </div>
        </div>
    );
}
