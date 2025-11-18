'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Gender, FitnessLevel, Goal, WorkoutMode } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { ArrowRight, Sparkles, Target, Dumbbell, Apple, Clock, Heart } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '' as Gender,
    height: '',
    weight: '',
    fitnessLevel: '' as FitnessLevel,
    goal: '' as Goal,
    workoutMode: '' as WorkoutMode,
    // Novas perguntas
    workoutDaysPerWeek: '',
    workoutDuration: '',
    injuries: '',
    dietaryRestrictions: '',
    sleepHours: '',
    stressLevel: '',
    waterIntake: '',
    previousExperience: ''
  });

  const handleNext = () => {
    if (step < 6) {
      setStep(step + 1);
    } else {
      // Salvar no localStorage (em produção, salvaria no banco de dados)
      localStorage.setItem('userProfile', JSON.stringify(formData));
      // Redirecionar para página de pagamento após completar onboarding
      router.push('/pricing');
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.name && formData.age && formData.gender;
      case 2:
        return formData.height && formData.weight;
      case 3:
        return formData.fitnessLevel && formData.goal;
      case 4:
        return formData.workoutMode && formData.workoutDaysPerWeek && formData.workoutDuration;
      case 5:
        return formData.sleepHours && formData.stressLevel && formData.waterIntake;
      case 6:
        return true; // Última etapa é opcional
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-cyan-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
              FitMind AI
            </h1>
          </div>
          <p className="text-gray-400">Seu Personal Trainer e Nutricionista com IA</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {[1, 2, 3, 4, 5, 6].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full mx-1 transition-all duration-300 ${
                  s <= step
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600'
                    : 'bg-gray-800'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-sm text-gray-400">Etapa {step} de 6</p>
        </div>

        {/* Form Card */}
        <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-8">
          {/* Step 1: Informações Básicas */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Vamos nos conhecer</h2>
                <p className="text-gray-400">Conte-nos sobre você</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-white">Nome Completo</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="João Silva"
                    className="bg-gray-800 border-gray-700 text-white mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="age" className="text-white">Idade</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    placeholder="25"
                    className="bg-gray-800 border-gray-700 text-white mt-2"
                  />
                </div>

                <div>
                  <Label className="text-white mb-3 block">Gênero</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'male', label: 'Masculino' },
                      { value: 'female', label: 'Feminino' },
                      { value: 'other', label: 'Outro' }
                    ].map((gender) => (
                      <button
                        key={gender.value}
                        onClick={() => setFormData({ ...formData, gender: gender.value as Gender })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.gender === gender.value
                            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                            : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        {gender.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Métricas Corporais */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Métricas Corporais</h2>
                <p className="text-gray-400">Ajude-nos a personalizar seu plano</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="height" className="text-white">Altura (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    placeholder="175"
                    className="bg-gray-800 border-gray-700 text-white mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="weight" className="text-white">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    placeholder="70"
                    className="bg-gray-800 border-gray-700 text-white mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="previousExperience" className="text-white">Experiência Prévia com Treinos</Label>
                  <textarea
                    id="previousExperience"
                    value={formData.previousExperience}
                    onChange={(e) => setFormData({ ...formData, previousExperience: e.target.value })}
                    placeholder="Ex: Já treinei por 6 meses na academia, fiz crossfit..."
                    className="w-full bg-gray-800 border-gray-700 text-white mt-2 p-3 rounded-lg min-h-[100px]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Nível e Objetivos */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <Target className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                <h2 className="text-2xl font-bold text-white mb-2">Sua Jornada Fitness</h2>
                <p className="text-gray-400">Onde você está e onde quer chegar?</p>
              </div>

              <div className="space-y-6">
                <div>
                  <Label className="text-white mb-3 block">Nível de Condicionamento Atual</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'beginner', label: 'Iniciante' },
                      { value: 'intermediate', label: 'Intermediário' },
                      { value: 'advanced', label: 'Avançado' }
                    ].map((level) => (
                      <button
                        key={level.value}
                        onClick={() => setFormData({ ...formData, fitnessLevel: level.value as FitnessLevel })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.fitnessLevel === level.value
                            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                            : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-white mb-3 block">Objetivo Principal</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: 'lose_weight', label: 'Perder Peso', icon: '🔥' },
                      { value: 'build_muscle', label: 'Ganhar Massa', icon: '💪' },
                      { value: 'get_toned', label: 'Definir Corpo', icon: '✨' },
                      { value: 'improve_mobility', label: 'Melhorar Mobilidade', icon: '🧘' }
                    ].map((goal) => (
                      <button
                        key={goal.value}
                        onClick={() => setFormData({ ...formData, goal: goal.value as Goal })}
                        className={`p-4 rounded-lg border-2 transition-all flex items-center gap-3 ${
                          formData.goal === goal.value
                            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                            : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <span className="text-2xl">{goal.icon}</span>
                        <span className="font-medium">{goal.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Preferências de Treino */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <Dumbbell className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                <h2 className="text-2xl font-bold text-white mb-2">Preferências de Treino</h2>
                <p className="text-gray-400">Como você prefere treinar?</p>
              </div>

              <div className="space-y-6">
                <div>
                  <Label className="text-white mb-3 block">Onde você prefere treinar?</Label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: 'home', label: 'Treino em Casa', icon: '🏠', desc: 'Equipamento mínimo' },
                      { value: 'gym', label: 'Academia', icon: '🏋️', desc: 'Equipamento completo' },
                      { value: 'mobility', label: 'Foco em Mobilidade', icon: '🧘', desc: 'Flexibilidade e movimento' },
                      { value: 'yoga', label: 'Yoga e Alongamento', icon: '🕉️', desc: 'Mente e corpo' }
                    ].map((mode) => (
                      <button
                        key={mode.value}
                        onClick={() => setFormData({ ...formData, workoutMode: mode.value as WorkoutMode })}
                        className={`p-6 rounded-lg border-2 transition-all ${
                          formData.workoutMode === mode.value
                            ? 'border-cyan-500 bg-cyan-500/10'
                            : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                        }`}
                      >
                        <div className="text-4xl mb-3">{mode.icon}</div>
                        <div className={`font-semibold mb-1 ${
                          formData.workoutMode === mode.value ? 'text-cyan-400' : 'text-white'
                        }`}>
                          {mode.label}
                        </div>
                        <div className="text-xs text-gray-400">{mode.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-white mb-3 block">Quantos dias por semana você pode treinar?</Label>
                  <div className="grid grid-cols-4 gap-3">
                    {['3', '4', '5', '6+'].map((days) => (
                      <button
                        key={days}
                        onClick={() => setFormData({ ...formData, workoutDaysPerWeek: days })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.workoutDaysPerWeek === days
                            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                            : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        {days} dias
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-white mb-3 block">Duração ideal do treino</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: '30', label: '30 min' },
                      { value: '45', label: '45 min' },
                      { value: '60', label: '60+ min' }
                    ].map((duration) => (
                      <button
                        key={duration.value}
                        onClick={() => setFormData({ ...formData, workoutDuration: duration.value })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.workoutDuration === duration.value
                            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                            : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <Clock className="w-5 h-5 mx-auto mb-2" />
                        {duration.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Estilo de Vida */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <Heart className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                <h2 className="text-2xl font-bold text-white mb-2">Estilo de Vida</h2>
                <p className="text-gray-400">Entenda seus hábitos para melhores resultados</p>
              </div>

              <div className="space-y-6">
                <div>
                  <Label className="text-white mb-3 block">Horas de sono por noite</Label>
                  <div className="grid grid-cols-4 gap-3">
                    {['<5h', '5-6h', '7-8h', '8+h'].map((sleep) => (
                      <button
                        key={sleep}
                        onClick={() => setFormData({ ...formData, sleepHours: sleep })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.sleepHours === sleep
                            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                            : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        {sleep}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-white mb-3 block">Nível de estresse diário</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'low', label: 'Baixo', icon: '😌' },
                      { value: 'medium', label: 'Médio', icon: '😐' },
                      { value: 'high', label: 'Alto', icon: '😰' }
                    ].map((stress) => (
                      <button
                        key={stress.value}
                        onClick={() => setFormData({ ...formData, stressLevel: stress.value })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.stressLevel === stress.value
                            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                            : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        <div className="text-2xl mb-2">{stress.icon}</div>
                        {stress.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-white mb-3 block">Consumo de água diário</Label>
                  <div className="grid grid-cols-4 gap-3">
                    {['<1L', '1-2L', '2-3L', '3+L'].map((water) => (
                      <button
                        key={water}
                        onClick={() => setFormData({ ...formData, waterIntake: water })}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.waterIntake === water
                            ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                            : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
                        }`}
                      >
                        💧 {water}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Informações Adicionais */}
          {step === 6 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <Apple className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
                <h2 className="text-2xl font-bold text-white mb-2">Informações Adicionais</h2>
                <p className="text-gray-400">Opcional, mas ajuda a personalizar ainda mais</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="injuries" className="text-white">Lesões ou limitações físicas</Label>
                  <textarea
                    id="injuries"
                    value={formData.injuries}
                    onChange={(e) => setFormData({ ...formData, injuries: e.target.value })}
                    placeholder="Ex: Dor no joelho direito, problema na lombar..."
                    className="w-full bg-gray-800 border-gray-700 text-white mt-2 p-3 rounded-lg min-h-[100px]"
                  />
                </div>

                <div>
                  <Label htmlFor="dietaryRestrictions" className="text-white">Restrições alimentares</Label>
                  <textarea
                    id="dietaryRestrictions"
                    value={formData.dietaryRestrictions}
                    onChange={(e) => setFormData({ ...formData, dietaryRestrictions: e.target.value })}
                    placeholder="Ex: Vegetariano, intolerância à lactose, alergia a nozes..."
                    className="w-full bg-gray-800 border-gray-700 text-white mt-2 p-3 rounded-lg min-h-[100px]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <Button
                onClick={() => setStep(step - 1)}
                variant="outline"
                className="flex-1 border-gray-700 text-gray-400 hover:bg-gray-800"
              >
                Voltar
              </Button>
            )}
            <Button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white disabled:opacity-50"
            >
              {step === 6 ? 'Começar Minha Jornada' : 'Continuar'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
