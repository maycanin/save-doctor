import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Stethoscope, Clock, Target } from 'lucide-react';

export default function GameScreen({ 
  score, 
  timeLeft, 
  gameObjects, 
  objectTypes, 
  onObjectClick 
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative"
    >
      {/* HUD */}
      <div className="flex justify-between items-center mb-6">
        <Badge variant="outline" className="px-4 py-2 text-lg bg-blue-50 border-blue-200">
          <Target className="w-5 h-5 mr-2" />
          Pontos: {score}
        </Badge>
        
        <Badge variant="outline" className={`px-4 py-2 text-lg ${timeLeft <= 10 ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200'}`}>
          <Clock className="w-5 h-5 mr-2" />
          Tempo: {timeLeft}s
        </Badge>
      </div>

      {/* Game Area */}
      <Card className="relative h-96 md:h-[500px] overflow-hidden bg-gradient-to-b from-sky-100 to-blue-100 border-2 border-blue-200">
        <CardContent className="p-0 h-full relative">
          {/* Médico na parte inferior */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-blue-500"
          >
            <Stethoscope className="w-8 h-8 text-blue-600" />
          </motion.div>

          {/* Objetos caindo */}
          {gameObjects.map((obj) => {
            const ObjectIcon = objectTypes[obj.type].icon;
            return (
              <motion.div
                key={obj.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className={`absolute w-16 h-16 ${objectTypes[obj.type].color} rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform duration-150 flex items-center justify-center border-2 border-white`}
                style={{
                  left: `${obj.x}%`,
                  top: `${obj.y}%`,
                }}
                onClick={() => onObjectClick(obj)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ObjectIcon className="w-6 h-6 text-white" />
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  {objectTypes[obj.type].name}
                </div>
              </motion.div>
            );
          })}

          {/* Instruções flutuantes */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-4 left-4 right-4 text-center"
          >
            <Badge variant="outline" className="bg-white/90 backdrop-blur-sm">
              💡 Clique nos objetos vermelhos! Evite os verdes!
            </Badge>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}