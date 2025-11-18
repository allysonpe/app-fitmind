'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  ArrowLeft, 
  User, 
  Mail, 
  CreditCard, 
  LogOut,
  Save,
  Crown,
  Calendar,
  Target,
  Dumbbell
} from 'lucide-react';

export default function SettingsPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    const profile = localStorage.getItem('userProfile');
    if (profile) {
      setUserProfile(JSON.parse(profile));
    }
  }, [user, router]);

  const handleSaveProfile = () => {
    setIsSaving(true);
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    setTimeout(() => {
      setIsSaving(false);
      alert('Perfil atualizado com sucesso!');
    }, 500);
  };

  const handleLogout = () => {
    if (confirm('Tem certeza que deseja sair?')) {
      logout();
    }
  };

  if (!user || !userProfile) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-cyan-400 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-400">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-cyan-500/30 bg-gradient-to-r from-gray-900 to-black sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              onClick={() => router.push('/')}
              variant="ghost"
              className="text-gray-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-cyan-400" />
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                Configurações
              </h1>
            </div>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          {/* Account Info */}
          <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{user.name}</h2>
                <p className="text-gray-400">{user.email}</p>
              </div>
            </div>

            {user.hasPaid && (
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                <Crown className="w-3 h-3 mr-1" />
                Membro Premium - {user.plan === 'monthly' ? 'Mensal' : user.plan === 'quarterly' ? 'Trimestral' : 'Anual'}
              </Badge>
            )}
          </Card>

          {/* Profile Settings */}
          <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Target className="w-5 h-5 text-cyan-400" />
              Informações do Perfil
            </h3>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white">Nome</Label>
                  <Input
                    value={userProfile.name || ''}
                    onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                    className="bg-gray-800 border-gray-700 text-white mt-2"
                  />
                </div>
                <div>
                  <Label className="text-white">Idade</Label>
                  <Input
                    type="number"
                    value={userProfile.age || ''}
                    onChange={(e) => setUserProfile({ ...userProfile, age: e.target.value })}
                    className="bg-gray-800 border-gray-700 text-white mt-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white">Altura (cm)</Label>
                  <Input
                    type="number"
                    value={userProfile.height || ''}
                    onChange={(e) => setUserProfile({ ...userProfile, height: e.target.value })}
                    className="bg-gray-800 border-gray-700 text-white mt-2"
                  />
                </div>
                <div>
                  <Label className="text-white">Peso (kg)</Label>
                  <Input
                    type="number"
                    value={userProfile.weight || ''}
                    onChange={(e) => setUserProfile({ ...userProfile, weight: e.target.value })}
                    className="bg-gray-800 border-gray-700 text-white mt-2"
                  />
                </div>
              </div>

              <div>
                <Label className="text-white">Objetivo</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                  {[
                    { value: 'lose_weight', label: 'Perder Peso' },
                    { value: 'build_muscle', label: 'Ganhar Massa' },
                    { value: 'get_toned', label: 'Definir' },
                    { value: 'improve_mobility', label: 'Mobilidade' }
                  ].map((goal) => (
                    <button
                      key={goal.value}
                      onClick={() => setUserProfile({ ...userProfile, goal: goal.value })}
                      className={`p-3 rounded-lg border-2 transition-all text-sm ${
                        userProfile.goal === goal.value
                          ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                          : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                      }`}
                    >
                      {goal.label}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleSaveProfile}
                disabled={isSaving}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? 'Salvando...' : 'Salvar Alterações'}
              </Button>
            </div>
          </Card>

          {/* Subscription */}
          {!user.hasPaid && (
            <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30 p-6">
              <div className="flex items-start gap-4">
                <Crown className="w-8 h-8 text-yellow-400 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">Desbloqueie Todo o Potencial</h3>
                  <p className="text-gray-300 mb-4">
                    Assine o plano Premium e tenha acesso a treinos personalizados, 
                    planos nutricionais e muito mais!
                  </p>
                  <Button
                    onClick={() => router.push('/pricing')}
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white"
                  >
                    <CreditCard className="w-4 h-4 mr-2" />
                    Ver Planos Premium
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Workout Stats */}
          <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-cyan-400" />
              Estatísticas de Treino
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-400 mb-1">28</div>
                <div className="text-sm text-gray-400">Treinos Totais</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">7</div>
                <div className="text-sm text-gray-400">Dias de Sequência</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400 mb-1">1.420</div>
                <div className="text-sm text-gray-400">Calorias Queimadas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-1">4</div>
                <div className="text-sm text-gray-400">Esta Semana</div>
              </div>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="bg-gradient-to-br from-red-500/10 to-gray-900 border-red-500/30 p-6">
            <h3 className="text-xl font-bold text-white mb-4">Zona de Perigo</h3>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full border-red-500/50 text-red-400 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair da Conta
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
