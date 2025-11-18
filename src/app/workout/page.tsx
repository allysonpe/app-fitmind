'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { workouts } from '@/lib/workout-data';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  SkipForward, 
  Check, 
  Clock,
  Flame,
  Dumbbell,
  Trophy,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

// Componente de Vídeo 3D com músculos destacados
function Exercise3DVideo({ exercise }: { exercise: any }) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Mapeamento de músculos por grupo muscular
  const muscleHighlights: Record<string, string[]> = {
    'Peito': ['peitoral-maior', 'peitoral-menor', 'deltoides-anterior'],
    'Costas': ['latissimo', 'trapezio', 'romboides', 'deltoides-posterior'],
    'Pernas': ['quadriceps', 'isquiotibiais', 'gluteos', 'panturrilhas'],
    'Ombros': ['deltoides-anterior', 'deltoides-lateral', 'deltoides-posterior'],
    'Bíceps': ['biceps-braquial', 'braquial'],
    'Tríceps': ['triceps-longo', 'triceps-lateral', 'triceps-medial'],
    'Abdômen': ['reto-abdominal', 'obliquos', 'transverso'],
    'Glúteos': ['gluteo-maximo', 'gluteo-medio', 'gluteo-minimo'],
  };

  const activeMuscles = muscleHighlights[exercise.muscleGroup] || [];

  return (
    <div className="relative aspect-video bg-gradient-to-br from-gray-900 to-black rounded-lg overflow-hidden border border-cyan-500/30">
      {/* Canvas 3D simulado */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 400 600"
          className="w-full h-full"
          style={{ maxHeight: '100%' }}
        >
          {/* Corpo base */}
          <g className="transition-all duration-500">
            {/* Cabeça */}
            <ellipse cx="200" cy="80" rx="40" ry="50" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
            
            {/* Pescoço */}
            <rect x="185" y="120" width="30" height="30" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
            
            {/* Tronco */}
            <path
              d="M 160 150 L 240 150 L 250 300 L 230 300 L 230 280 L 170 280 L 170 300 L 150 300 Z"
              fill="#1a1a1a"
              stroke="#333"
              strokeWidth="2"
            />
            
            {/* Peitoral (destacado em vermelho se ativo) */}
            {activeMuscles.some(m => m.includes('peitoral')) && (
              <path
                d="M 170 160 L 230 160 L 235 200 L 200 210 L 165 200 Z"
                fill="#ef4444"
                opacity={isAnimating ? 0.8 : 0.5}
                className="transition-opacity duration-500"
              >
                <animate
                  attributeName="opacity"
                  values="0.5;0.9;0.5"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </path>
            )}
            
            {/* Abdômen (destacado em vermelho se ativo) */}
            {activeMuscles.some(m => m.includes('abdominal')) && (
              <>
                <rect x="180" y="220" width="40" height="20" fill="#ef4444" opacity={isAnimating ? 0.8 : 0.5} rx="2">
                  <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
                </rect>
                <rect x="180" y="245" width="40" height="20" fill="#ef4444" opacity={isAnimating ? 0.7 : 0.4} rx="2">
                  <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" />
                </rect>
              </>
            )}
            
            {/* Braço Esquerdo */}
            <g>
              {/* Ombro esquerdo */}
              {activeMuscles.some(m => m.includes('deltoides')) && (
                <circle cx="150" cy="165" r="20" fill="#ef4444" opacity={isAnimating ? 0.8 : 0.5}>
                  <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx="150" cy="165" r="20" fill="none" stroke="#333" strokeWidth="2" />
              
              {/* Bíceps esquerdo */}
              <rect x="135" y="185" width="30" height="60" fill={activeMuscles.some(m => m.includes('biceps')) ? '#ef4444' : '#1a1a1a'} stroke="#333" strokeWidth="2" rx="15">
                {activeMuscles.some(m => m.includes('biceps')) && (
                  <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
                )}
              </rect>
              
              {/* Antebraço esquerdo */}
              <rect x="140" y="245" width="20" height="55" fill="#1a1a1a" stroke="#333" strokeWidth="2" rx="10" />
              
              {/* Mão esquerda */}
              <ellipse cx="150" cy="305" rx="12" ry="15" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
            </g>
            
            {/* Braço Direito */}
            <g>
              {/* Ombro direito */}
              {activeMuscles.some(m => m.includes('deltoides')) && (
                <circle cx="250" cy="165" r="20" fill="#ef4444" opacity={isAnimating ? 0.8 : 0.5}>
                  <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx="250" cy="165" r="20" fill="none" stroke="#333" strokeWidth="2" />
              
              {/* Tríceps direito */}
              <rect x="235" y="185" width="30" height="60" fill={activeMuscles.some(m => m.includes('triceps')) ? '#ef4444' : '#1a1a1a'} stroke="#333" strokeWidth="2" rx="15">
                {activeMuscles.some(m => m.includes('triceps')) && (
                  <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
                )}
              </rect>
              
              {/* Antebraço direito */}
              <rect x="240" y="245" width="20" height="55" fill="#1a1a1a" stroke="#333" strokeWidth="2" rx="10" />
              
              {/* Mão direita */}
              <ellipse cx="250" cy="305" rx="12" ry="15" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
            </g>
            
            {/* Costas (visível de lado) */}
            {activeMuscles.some(m => m.includes('latissimo') || m.includes('trapezio')) && (
              <path
                d="M 165 160 L 155 200 L 160 250 L 170 250 L 170 200 Z"
                fill="#ef4444"
                opacity={isAnimating ? 0.7 : 0.4}
              >
                <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2s" repeatCount="indefinite" />
              </path>
            )}
            
            {/* Perna Esquerda */}
            <g>
              {/* Quadríceps/Glúteos esquerdo */}
              <rect 
                x="170" 
                y="300" 
                width="30" 
                height="100" 
                fill={activeMuscles.some(m => m.includes('quadriceps') || m.includes('gluteo')) ? '#ef4444' : '#1a1a1a'} 
                stroke="#333" 
                strokeWidth="2" 
                rx="15"
              >
                {activeMuscles.some(m => m.includes('quadriceps') || m.includes('gluteo')) && (
                  <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
                )}
              </rect>
              
              {/* Panturrilha esquerda */}
              <rect 
                x="175" 
                y="400" 
                width="20" 
                height="80" 
                fill={activeMuscles.some(m => m.includes('panturrilha')) ? '#ef4444' : '#1a1a1a'} 
                stroke="#333" 
                strokeWidth="2" 
                rx="10"
              >
                {activeMuscles.some(m => m.includes('panturrilha')) && (
                  <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
                )}
              </rect>
              
              {/* Pé esquerdo */}
              <ellipse cx="185" cy="490" rx="15" ry="10" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
            </g>
            
            {/* Perna Direita */}
            <g>
              {/* Quadríceps/Glúteos direito */}
              <rect 
                x="200" 
                y="300" 
                width="30" 
                height="100" 
                fill={activeMuscles.some(m => m.includes('quadriceps') || m.includes('gluteo')) ? '#ef4444' : '#1a1a1a'} 
                stroke="#333" 
                strokeWidth="2" 
                rx="15"
              >
                {activeMuscles.some(m => m.includes('quadriceps') || m.includes('gluteo')) && (
                  <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
                )}
              </rect>
              
              {/* Panturrilha direita */}
              <rect 
                x="205" 
                y="400" 
                width="20" 
                height="80" 
                fill={activeMuscles.some(m => m.includes('panturrilha')) ? '#ef4444' : '#1a1a1a'} 
                stroke="#333" 
                strokeWidth="2" 
                rx="10"
              >
                {activeMuscles.some(m => m.includes('panturrilha')) && (
                  <animate attributeName="opacity" values="0.5;0.9;0.5" dur="2s" repeatCount="indefinite" />
                )}
              </rect>
              
              {/* Pé direito */}
              <ellipse cx="215" cy="490" rx="15" ry="10" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
            </g>
          </g>
        </svg>
      </div>
      
      {/* Overlay com informações */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-red-500/50">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <p className="text-sm font-semibold text-red-400">Músculos Ativos</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeMuscles.map((muscle, index) => (
              <Badge 
                key={index} 
                className="bg-red-500/20 text-red-400 border-red-500/30 text-xs"
              >
                {muscle.replace(/-/g, ' ')}
              </Badge>
            ))}
          </div>
        </div>
      </div>
      
      {/* Indicador de animação */}
      <div className="absolute top-4 right-4">
        <div className="bg-cyan-500/20 backdrop-blur-sm rounded-full px-3 py-1 border border-cyan-500/30 flex items-center gap-2">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-cyan-400 font-semibold">ANIMAÇÃO 3D</span>
        </div>
      </div>
    </div>
  );
}

export default function WorkoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [workoutId, setWorkoutId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timer, setTimer] = useState(0);
  const [restTimer, setRestTimer] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [workoutCompleted, setWorkoutCompleted] = useState(false);

  useEffect(() => {
    // Aguardar um momento para garantir que searchParams está disponível
    const timer = setTimeout(() => {
      const id = searchParams.get('id');
      console.log('Workout ID from URL:', id); // Debug
      setWorkoutId(id);
      setIsLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [searchParams]);

  // Timer para exercício
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && !isResting) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isResting]);

  // Timer para descanso
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isResting && restTimer > 0) {
      interval = setInterval(() => {
        setRestTimer((prev) => {
          if (prev <= 1) {
            setIsResting(false);
            if (soundEnabled) {
              // Som de notificação (simulado)
              console.log('🔔 Descanso terminado!');
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restTimer, soundEnabled]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400 mb-4"></div>
          <p className="text-gray-400">Carregando treino...</p>
        </div>
      </div>
    );
  }

  if (!workoutId) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Nenhum treino selecionado</p>
          <Button onClick={() => router.push('/')}>Voltar ao Dashboard</Button>
        </div>
      </div>
    );
  }

  const workout = workouts.find((w) => w.id === workoutId);

  if (!workout) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 mb-4">Treino não encontrado</p>
          <Button onClick={() => router.push('/')}>Voltar ao Dashboard</Button>
        </div>
      </div>
    );
  }

  const currentExercise = workout.exercises[currentExerciseIndex];
  const progress = ((currentExerciseIndex + 1) / workout.exercises.length) * 100;

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNextExercise = () => {
    if (currentExerciseIndex < workout.exercises.length - 1) {
      setCompletedExercises([...completedExercises, currentExerciseIndex]);
      setTimer(0);
      setIsPlaying(false);
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      
      // Iniciar descanso
      setIsResting(true);
      setRestTimer(60); // 60 segundos de descanso
    } else {
      // Treino completo
      setCompletedExercises([...completedExercises, currentExerciseIndex]);
      setWorkoutCompleted(true);
      setIsPlaying(false);
    }
  };

  const handleSkipRest = () => {
    setIsResting(false);
    setRestTimer(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (workoutCompleted) {
    return (
      <div className="min-h-screen bg-black">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex p-8 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 mb-6">
                <Trophy className="w-24 h-24 text-yellow-400" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">
                Treino Completo! 🎉
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Parabéns! Você completou {workout.name}
              </p>
            </div>

            <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-8 mb-8">
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <Clock className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">{workout.duration}</p>
                  <p className="text-sm text-gray-400">minutos</p>
                </div>
                <div>
                  <Flame className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">{workout.caloriesBurned}</p>
                  <p className="text-sm text-gray-400">calorias</p>
                </div>
                <div>
                  <Dumbbell className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-white">{workout.exercises.length}</p>
                  <p className="text-sm text-gray-400">exercícios</p>
                </div>
              </div>

              <div className="space-y-4">
                <Button
                  onClick={() => router.push('/')}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-6"
                >
                  Voltar ao Dashboard
                </Button>
                <Button
                  onClick={() => {
                    setWorkoutCompleted(false);
                    setCurrentExerciseIndex(0);
                    setCompletedExercises([]);
                    setTimer(0);
                  }}
                  variant="outline"
                  className="w-full border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                >
                  Fazer Novamente
                </Button>
              </div>
            </Card>

            <p className="text-gray-400 text-sm">
              Continue assim e você alcançará seus objetivos! 💪
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isResting) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="mb-8">
            <div className="inline-flex p-8 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 mb-6">
              <Clock className="w-24 h-24 text-cyan-400" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">
              Descanso
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              Recupere-se antes do próximo exercício
            </p>
          </div>

          <div className="mb-8">
            <div className="text-7xl font-bold text-cyan-400 mb-4">
              {formatTime(restTimer)}
            </div>
            <Progress value={((60 - restTimer) / 60) * 100} className="h-2" />
          </div>

          <div className="space-y-4">
            <Button
              onClick={handleSkipRest}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-6"
            >
              <SkipForward className="w-5 h-5 mr-2" />
              Pular Descanso
            </Button>
            <p className="text-gray-400 text-sm">
              Próximo: {workout.exercises[currentExerciseIndex]?.name}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-cyan-500/30 bg-gradient-to-r from-gray-900 to-black sticky top-0 z-50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              onClick={() => router.push('/')}
              variant="ghost"
              className="text-gray-400 hover:text-white"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar
            </Button>
            <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
              {currentExerciseIndex + 1} / {workout.exercises.length}
            </Badge>
            <Button
              onClick={() => setSoundEnabled(!soundEnabled)}
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:text-white"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Progress Bar */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm text-gray-400">Progresso do Treino</p>
              <p className="text-sm text-cyan-400 font-semibold">{Math.round(progress)}%</p>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Exercise Card */}
          <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-8">
            <div className="space-y-6">
              {/* Exercise Name */}
              <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {currentExercise.name}
                </h1>
                <p className="text-gray-400">{currentExercise.muscleGroup}</p>
              </div>

              {/* Vídeo 3D com músculos destacados */}
              <Exercise3DVideo exercise={currentExercise} />

              {/* Exercise Details */}
              <div className="grid grid-cols-3 gap-4">
                <Card className="bg-gray-900/50 border-cyan-500/20 p-4 text-center">
                  <p className="text-sm text-gray-400 mb-1">Séries</p>
                  <p className="text-2xl font-bold text-white">{currentExercise.sets}</p>
                </Card>
                <Card className="bg-gray-900/50 border-cyan-500/20 p-4 text-center">
                  <p className="text-sm text-gray-400 mb-1">Repetições</p>
                  <p className="text-2xl font-bold text-white">{currentExercise.reps}</p>
                </Card>
                <Card className="bg-gray-900/50 border-cyan-500/20 p-4 text-center">
                  <p className="text-sm text-gray-400 mb-1">Tempo</p>
                  <p className="text-2xl font-bold text-cyan-400">{formatTime(timer)}</p>
                </Card>
              </div>

              {/* Instructions */}
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Instruções:</h3>
                <p className="text-gray-300 leading-relaxed">
                  {currentExercise.instructions || 
                    'Execute o exercício com boa forma, controlando o movimento. Respire adequadamente e mantenha o core ativado durante toda a execução.'}
                </p>
              </div>

              {/* Control Buttons */}
              <div className="flex gap-4">
                <Button
                  onClick={handlePlayPause}
                  className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold py-6 text-lg"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-5 h-5 mr-2" />
                      Pausar
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 mr-2" />
                      {timer > 0 ? 'Continuar' : 'Iniciar'}
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleNextExercise}
                  variant="outline"
                  className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 py-6 px-8"
                >
                  {currentExerciseIndex === workout.exercises.length - 1 ? (
                    <>
                      <Check className="w-5 h-5 mr-2" />
                      Finalizar
                    </>
                  ) : (
                    <>
                      <SkipForward className="w-5 h-5 mr-2" />
                      Próximo
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>

          {/* Exercise List */}
          <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Lista de Exercícios</h3>
            <div className="space-y-2">
              {workout.exercises.map((exercise, index) => (
                <div
                  key={exercise.id}
                  className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                    index === currentExerciseIndex
                      ? 'bg-cyan-500/20 border border-cyan-500/30'
                      : completedExercises.includes(index)
                      ? 'bg-green-500/10 border border-green-500/20'
                      : 'bg-gray-900/50 border border-gray-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      completedExercises.includes(index)
                        ? 'bg-green-500 text-white'
                        : index === currentExerciseIndex
                        ? 'bg-cyan-500 text-white'
                        : 'bg-gray-800 text-gray-400'
                    }`}>
                      {completedExercises.includes(index) ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <span className="text-sm font-semibold">{index + 1}</span>
                      )}
                    </div>
                    <div>
                      <p className={`font-semibold ${
                        index === currentExerciseIndex ? 'text-cyan-400' : 'text-white'
                      }`}>
                        {exercise.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        {exercise.sets} séries × {exercise.reps} reps
                      </p>
                    </div>
                  </div>
                  {index === currentExerciseIndex && (
                    <Badge className="bg-cyan-500 text-white">Atual</Badge>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
