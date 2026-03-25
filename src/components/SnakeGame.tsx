import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';
import { Trophy, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Wall collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'arrowup': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'arrowdown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'arrowleft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'arrowright': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
        case 'r': resetGame(); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Create a trail effect by not clearing the canvas fully
    ctx.fillStyle = 'rgba(10, 10, 10, 0.3)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (jarring contrast)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake with jarring colors
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      const opacity = Math.max(0.4, 1 - (index / snake.length) * 0.6);
      
      ctx.fillStyle = isHead ? '#00ffff' : `rgba(255, 0, 255, ${opacity})`;
      ctx.shadowBlur = isHead ? 20 : 0;
      ctx.shadowColor = isHead ? '#00ffff' : '#ff00ff';
      
      const x = segment.x * cellSize + 1;
      const y = segment.y * cellSize + 1;
      const size = cellSize - 2;
      
      ctx.beginPath();
      ctx.rect(x, y, size, size); // Raw squares
      ctx.fill();
    });

    // Draw food with intense glow
    ctx.fillStyle = '#ffff00';
    ctx.shadowBlur = 30;
    ctx.shadowColor = '#ffff00';
    ctx.beginPath();
    ctx.rect(
      food.x * cellSize + 4,
      food.y * cellSize + 4,
      cellSize - 8,
      cellSize - 8
    );
    ctx.fill();

    // Reset shadow for next frame
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex justify-between w-full max-w-[400px] px-4">
        <div className="flex flex-col p-4 glitch-border">
          <span className="text-xs uppercase tracking-[0.3em] text-glitch-magenta mb-1">SCORE_DATA</span>
          <span 
            className="text-5xl font-black glitch-text-cyan glitch-skew" 
            data-text={score.toString().padStart(4, '0')}
          >
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end p-4 glitch-border">
          <span className="text-xs uppercase tracking-[0.3em] text-glitch-magenta mb-1">MAX_SCORE</span>
          <div className="flex items-center gap-3">
            <Trophy size={20} className="text-glitch-yellow" />
            <span className="text-3xl font-bold glitch-text-cyan">{highScore.toString().padStart(4, '0')}</span>
          </div>
        </div>
      </div>

      <div className="relative group animate-tear">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="glitch-border rounded-none bg-black/80 cursor-none"
        />
        
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-void-black/90 backdrop-blur-sm"
            >
              {isGameOver ? (
                <div className="text-center space-y-6">
                  <h2 className="text-6xl font-black glitch-text-magenta uppercase tracking-tighter animate-pulse">SYSTEM_FAILURE</h2>
                  <p className="text-glitch-cyan text-xl">FINAL_DATA: {score}</p>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-3 px-8 py-4 bg-glitch-magenta text-void-black font-black uppercase tracking-widest hover:bg-glitch-cyan transition-all duration-300"
                  >
                    <RotateCcw size={24} />
                    REBOOT_CORE
                  </button>
                </div>
              ) : (
                <div className="text-center space-y-8">
                  <h2 className="text-6xl font-black glitch-text-cyan uppercase tracking-tighter glitch-skew">STANDBY</h2>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="px-10 py-4 bg-glitch-cyan text-void-black font-black uppercase tracking-widest hover:bg-glitch-magenta transition-all duration-300"
                  >
                    RESUME_LINK
                  </button>
                  <p className="text-sm text-glitch-yellow uppercase tracking-widest opacity-80">
                    [INPUT: ARROWS] // [COMMAND: SPACE_TO_HALT]
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SnakeGame;
