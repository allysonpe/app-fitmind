'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import WorkoutCard from '@/components/custom/workout-card';
import NutritionPanel from '@/components/custom/nutrition-panel';
import AIChat from '@/components/custom/ai-chat';
import { workouts, sampleNutritionPlan } from '@/lib/workout-data';
import { 
  Sparkles, 
  TrendingUp, 
  Flame, 
  Target, 
  Calendar,
  Award,
  CreditCard,
  Settings,
  Lock,
  Crown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function HomePage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [userName, setUserName] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [activeTab, setActiveTab] = useState<'workouts' | 'nutrition' | 'progress'>('workouts');

  useEffect(() => {
    if (isLoading) return;

    // Verificar se usuário está autenticado
    if (!user) {
      router.push('/login');
      return;
    }

    // Verificar se usuário completou onboarding
    const userProfile = localStorage.getItem('userProfile');
    if (!userProfile) {
      router.push('/onboarding');
      return;
    }

    const profile = JSON.parse(userProfile);
    setUserName(profile.name);
  }, [user, isLoading, router]);

  // Mostrar loading enquanto verifica autenticação
  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-cyan-400 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-400">Carregando...</p>
        </div>
      </div>
    );
  }

  // Se usuário não pagou, mostrar bloqueio de conteúdo
  if (!user.hasPaid) {
    return (
      <div className="min-h-screen bg-black">
        {/* Header */}
        <header className="border-b border-cyan-500/30 bg-gradient-to-r from-gray-900 to-black sticky top-0 z-50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                    FitMind AI
                  </h1>
                  <p className="text-xs text-gray-400">Bem-vindo, {userName}!</p>
                </div>
              </div>

              <Button
                onClick={() => router.push('/settings')}
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-white"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Locked Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex p-6 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 mb-6">
                <Lock className="w-16 h-16 text-yellow-400" />
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">
                Conteúdo Premium Bloqueado
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Para acessar treinos personalizados, planos nutricionais e o Coach IA, 
                você precisa assinar um plano Premium.
              </p>
            </div>

            <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30 p-8 mb-8">
              <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-4">
                Desbloqueie Todo o Potencial do FitMind AI
              </h2>
              <ul className="text-left space-y-3 mb-6 max-w-md mx-auto">
                {[
                  'Treinos personalizados ilimitados',
                  'Planos nutricionais com IA',
                  'Coach IA 24/7 para orientação',
                  'Vídeos 3D dos exercícios',
                  'Rastreamento de progresso',
                  'Suporte prioritário'
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <Sparkles className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => router.push('/pricing')}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white font-semibold py-6 px-8 text-lg"
              >
                <Crown className="w-5 h-5 mr-2" />
                Ver Planos Premium
              </Button>
            </Card>

            <p className="text-gray-400 text-sm">
              Já é assinante? Entre em contato com o suporte se houver algum problema.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Conteúdo completo para usuários pagos
  const stats = [
    { label: 'Treinos esta Semana', value: '4', icon: Flame, color: 'text-orange-400' },
    { label: 'Calorias Queimadas', value: '1.420', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Sequência Atual', value: '7 dias', icon: Target, color: 'text-cyan-400' },
    { label: 'Total de Treinos', value: '28', icon: Award, color: 'text-yellow-400' }
  ];

  const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long' });

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-cyan-500/30 bg-gradient-to-r from-gray-900 to-black sticky top-0 z-50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                  FitMind AI
                </h1>
                <p className="text-xs text-gray-400">Bem-vindo de volta, {userName}!</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 hidden md:flex">
                <Crown className="w-3 h-3 mr-1" />
                Premium
              </Badge>
              <Button
                onClick={() => setShowChat(!showChat)}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Coach IA
              </Button>
              <Button 
                onClick={() => router.push('/settings')}
                variant="ghost" 
                size="icon" 
                className="text-gray-400 hover:text-white"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <Card
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-4 hover:border-cyan-400/50 transition-all"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    <p className="text-xs text-gray-400">{stat.label}</p>
                  </div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </Card>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-gray-800">
              {(['workouts', 'nutrition', 'progress'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-semibold transition-all ${
                    activeTab === tab
                      ? 'text-cyan-400 border-b-2 border-cyan-400'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  {tab === 'workouts' && 'Treinos'}
                  {tab === 'nutrition' && 'Nutrição'}
                  {tab === 'progress' && 'Progresso'}
                </button>
              ))}
            </div>

            {/* Workouts Tab */}
            {activeTab === 'workouts' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">Treinos de Hoje</h2>
                    <p className="text-gray-400">Personalizados para seus objetivos</p>
                  </div>
                  <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                    <Calendar className="w-3 h-3 mr-1" />
                    {today}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {workouts.slice(0, 4).map((workout) => (
                    <WorkoutCard
                      key={workout.id}
                      workout={workout}
                      onStart={() => alert(`Iniciando ${workout.name}! 💪`)}
                    />
                  ))}
                </div>

                {/* Quick Tips */}
                <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30 p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-cyan-500/20">
                      <Sparkles className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Dica IA do Dia</h3>
                      <p className="text-gray-300">
                        💡 Foque na sobrecarga progressiva! Tente aumentar peso, repetições ou séries a cada semana. 
                        Pequenas melhorias se transformam em resultados massivos ao longo do tempo. Você consegue! 💪
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Nutrition Tab */}
            {activeTab === 'nutrition' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Plano Nutricional</h2>
                  <p className="text-gray-400">Alimente seu corpo corretamente</p>
                </div>

                <NutritionPanel 
                  nutritionPlan={sampleNutritionPlan} 
                  consumedCalories={850}
                />
              </div>
            )}

            {/* Progress Tab */}
            {activeTab === 'progress' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Seu Progresso</h2>
                  <p className="text-gray-400">Acompanhe sua transformação</p>
                </div>

                <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-8 text-center">
                  <TrendingUp className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">Rastreamento de Progresso em Breve!</h3>
                  <p className="text-gray-400">
                    Estamos construindo análises avançadas para rastrear sua composição corporal, 
                    ganhos de força e jornada fitness geral. Fique ligado! 📊
                  </p>
                </Card>

                {/* Achievements */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { title: 'Primeiro Treino', icon: '🎯', unlocked: true },
                    { title: 'Sequência 7 Dias', icon: '🔥', unlocked: true },
                    { title: '10 Treinos', icon: '💪', unlocked: true },
                    { title: 'Sequência 30 Dias', icon: '⭐', unlocked: false },
                    { title: '50 Treinos', icon: '🏆', unlocked: false },
                    { title: 'Meta Alcançada', icon: '👑', unlocked: false }
                  ].map((achievement, index) => (
                    <Card
                      key={index}
                      className={`p-4 text-center transition-all ${
                        achievement.unlocked
                          ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-500/30'
                          : 'bg-gray-900 border-gray-800 opacity-50'
                      }`}
                    >
                      <div className="text-4xl mb-2">{achievement.icon}</div>
                      <p className={`text-sm font-semibold ${
                        achievement.unlocked ? 'text-cyan-400' : 'text-gray-500'
                      }`}>
                        {achievement.title}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - AI Chat */}
          <div className="lg:col-span-1">
            <div className={`sticky top-24 ${showChat ? 'block' : 'hidden lg:block'}`}>
              <AIChat />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Chat Overlay */}
      {showChat && (
        <div className="lg:hidden fixed inset-0 bg-black/90 z-50 p-4">
          <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">Coach IA</h2>
              <Button
                onClick={() => setShowChat(false)}
                variant="ghost"
                size="icon"
                className="text-gray-400"
              >
                ✕
              </Button>
            </div>
            <AIChat />
          </div>
        </div>
      )}
    </div>
  );
}
