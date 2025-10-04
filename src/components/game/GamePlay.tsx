import { useState, useEffect, useCallback, useRef } from "react";
// Mantenha os imports das imagens do médico
import doctorHappyImage from "@/assets/doctor-happy.png"; 
import doctorWorriedImage from "@/assets/doctor-worried.png"; 
// Importe os novos ícones para os itens que caem
import badObjectIcon from "@/assets/paper-document-icon.png"; 
import goodObjectIcon from "@/assets/user-icon.png"; 

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Target } from "lucide-react";

interface GameObject {
  id: number;
  type: 'glosa' | 'atendimento' | 'paciente' | 'papelada';
  x: number;
  y: number;
  speed: number;
}

interface GamePlayProps {
  onGameEnd: (score: number) => void;
}

export const GamePlay = ({ onGameEnd }: GamePlayProps) => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [objects, setObjects] = useState<GameObject[]>([]);
  const [gameRunning, setGameRunning] = useState(true);
  const [medicoPreocupado, setMedicoPreocupado] = useState(false);
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const objectIdRef = useRef(0);

  const objectTypes = {
    glosa: { icon: badObjectIcon, color: 'bg-red-500', name: 'Glosa', points: 10, isGood: false },
    papelada: { icon: badObjectIcon, color: 'bg-red-500', name: 'Papelada', points: 10, isGood: false },
    paciente: { icon: goodObjectIcon, color: 'bg-green-500', name: 'Paciente', points: -20, isGood: true },
    atendimento: { icon: goodObjectIcon, color: 'bg-green-500', name: 'Atendimento', points: -20, isGood: true },
  };

  const createObject = useCallback(() => {
    if (gameRunning) {
      const types = Object.keys(objectTypes);
      const randomType = types[Math.floor(Math.random() * types.length)] as keyof typeof objectTypes;
      const gameArea = gameAreaRef.current;
      if (!gameArea) return;
      const maxX = gameArea.clientWidth - 80;
      
      const newObject: GameObject = {
        id: objectIdRef.current++,
        type: randomType,
        x: Math.random() * maxX,
        y: -60,
        speed: 2 + Math.random() * 2,
      };
      setObjects(prev => [...prev, newObject]);
    }
  }, [gameRunning]);

  const handleObjectClick = useCallback((object: GameObject) => {
    if (!gameRunning) return;
    
    const typeData = objectTypes[object.type];
    // Corrigida a lógica de pontuação
    setScore(prev => prev + typeData.points);
    setObjects(prev => prev.filter(obj => obj.id !== object.id));
  }, [gameRunning]);
  
  const updateGame = useCallback(() => {
    if (!gameRunning) return;

    setObjects(prev => {
      const gameArea = gameAreaRef.current;
      if (!gameArea) return prev;

      const updatedObjects = prev.map(obj => ({
        ...obj,
        y: obj.y + obj.speed
      }));

      const gameHeight = gameArea.clientHeight;
      const objectsToRemove: number[] = [];

      updatedObjects.forEach(obj => {
        if (obj.y >= gameHeight - 60) {
          const objectType = objectTypes[obj.type];

          if (!objectType.isGood) {
            setScore(prev => prev - 10);
            setMedicoPreocupado(true);
            setTimeout(() => {
              setMedicoPreocupado(false);
            }, 1000);
          }
          objectsToRemove.push(obj.id);
        }
      });
    
      return updatedObjects.filter(obj => !objectsToRemove.includes(obj.id));
    });
    animationRef.current = requestAnimationFrame(updateGame);
  }, [gameRunning]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  useEffect(() => {
    const spawner = setInterval(() => {
      createObject();
    }, 1200);
    return () => clearInterval(spawner);
  }, [createObject]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(updateGame);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [updateGame]);
  
  useEffect(() => {
    if (!gameRunning && timeLeft === 0) {
      setTimeout(() => onGameEnd(score), 1000);
    }
  }, [gameRunning, timeLeft, score, onGameEnd]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-card shadow-game">
        <Card className="px-4 py-2 bg-gradient-medical flex items-center">
          <Target className="w-5 h-5 mr-2" />
          <span className="text-primary-foreground font-bold">Pontos: {score}</span>
        </Card>
        <Card className="px-4 py-2 bg-accent flex items-center">
          <Clock className="w-5 h-5 mr-2" />
          <span className="font-bold">Tempo: {timeLeft}s</span>
        </Card>
      </div>

      {/* Game Area */}
      <div 
        ref={gameAreaRef}
        className="flex-1 relative overflow-hidden bg-gradient-to-b from-accent to-muted"
        style={{ minHeight: '70vh' }}
      >
        {/* Falling Objects */}
        {objects.map(obj => {
          const objectType = objectTypes[obj.type];
          return (
            <div
              key={obj.id}
              className={`absolute w-16 h-16 sm:w-20 sm:h-20 ${objectType.color} rounded-full cursor-pointer shadow-game hover:scale-110 transition-transform flex flex-col items-center justify-center text-xs sm:text-sm font-bold text-white text-center leading-tight select-none touch-manipulation`}
              style={{
                left: `${obj.x}px`,
                top: `${obj.y}px`,
                transform: 'translate3d(0,0,0)',
              }}
              onClick={() => handleObjectClick(obj)}
              onTouchStart={() => handleObjectClick(obj)}
            >
              <img src={objectType.icon} alt={objectType.name} className="w-10 h-10 object-contain" />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                {objectType.name}
              </div>
            </div>
          );
        })}

        {/* Doctor */}
        <div 
          className="absolute bottom-4 left-1/2 w-16 h-16 sm:w-20 sm:h-20 transition-none"
          style={{
            transform: 'translateX(-50%)',
          }}
        >
          <img 
            src={medicoPreocupado ? doctorWorriedImage : doctorHappyImage}
            alt="Médico"
            className="w-full h-full object-contain drop-shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};