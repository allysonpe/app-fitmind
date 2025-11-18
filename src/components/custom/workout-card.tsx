'use client';

import { Workout } from '@/lib/types';
import { Play, Clock, Flame, Dumbbell } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';

interface WorkoutCardProps {
  workout: Workout;
  onStart?: () => void;
}

export default function WorkoutCard({ workout, onStart }: WorkoutCardProps) {
  const router = useRouter();
  
  const difficultyColors = {
    beginner: 'bg-green-500/20 text-green-400 border-green-500/30',
    intermediate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    advanced: 'bg-red-500/20 text-red-400 border-red-500/30'
  };

  const difficultyLabels = {
    beginner: 'INICIANTE',
    intermediate: 'INTERMEDIÁRIO',
    advanced: 'AVANÇADO'
  };

  const modeIcons = {
    home: '🏠',
    gym: '🏋️',
    mobility: '🧘',
    yoga: '🕉️'
  };

  const handleStartWorkout = () => {
    if (onStart) {
      onStart();
    }
    router.push(`/workout?id=${workout.id}`);
  };

  return (
    <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 overflow-hidden group">
      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{modeIcons[workout.mode]}</span>
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                {workout.name}
              </h3>
            </div>
            <Badge className={`${difficultyColors[workout.difficulty]} border`}>
              {difficultyLabels[workout.difficulty]}
            </Badge>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-center gap-2 text-gray-400">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span className="text-sm">{workout.duration} min</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Flame className="w-4 h-4 text-orange-400" />
            <span className="text-sm">{workout.caloriesBurned} cal</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Dumbbell className="w-4 h-4 text-cyan-400" />
            <span className="text-sm">{workout.exercises.length} exercícios</span>
          </div>
        </div>

        {/* Exercises Preview */}
        <div className="space-y-2">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Exercícios:</p>
          <div className="flex flex-wrap gap-2">
            {workout.exercises.slice(0, 3).map((exercise) => (
              <span
                key={exercise.id}
                className="text-xs px-2 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
              >
                {exercise.name}
              </span>
            ))}
            {workout.exercises.length > 3 && (
              <span className="text-xs px-2 py-1 rounded-full bg-gray-800 text-gray-400">
                +{workout.exercises.length - 3} mais
              </span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <Button
          onClick={handleStartWorkout}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold shadow-lg shadow-cyan-500/30 transition-all duration-300 group-hover:shadow-cyan-500/50"
        >
          <Play className="w-4 h-4 mr-2" />
          Iniciar Treino
        </Button>
      </div>

      {/* Animated Border Effect */}
      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 blur-xl" />
      </div>
    </Card>
  );
}
