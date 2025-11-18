'use client';

import { NutritionPlan } from '@/lib/types';
import { Apple, Flame, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface NutritionPanelProps {
  nutritionPlan: NutritionPlan;
  consumedCalories?: number;
}

export default function NutritionPanel({ 
  nutritionPlan, 
  consumedCalories = 0 
}: NutritionPanelProps) {
  const caloriesProgress = (consumedCalories / nutritionPlan.dailyCalories) * 100;
  const proteinProgress = (nutritionPlan.macros.protein / 150) * 100;
  const carbsProgress = (nutritionPlan.macros.carbs / 200) * 100;
  const fatsProgress = (nutritionPlan.macros.fats / 70) * 100;

  return (
    <div className="space-y-4">
      {/* Daily Calories Card */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-gradient-to-br from-orange-500 to-red-600">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Calorias Diárias</p>
              <p className="text-2xl font-bold text-white">
                {consumedCalories} / {nutritionPlan.dailyCalories}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">Restantes</p>
            <p className="text-xl font-semibold text-cyan-400">
              {nutritionPlan.dailyCalories - consumedCalories}
            </p>
          </div>
        </div>
        <Progress value={caloriesProgress} className="h-2 bg-gray-800" />
      </Card>

      {/* Macros Card */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <h3 className="text-lg font-semibold text-white">Macronutrientes</h3>
        </div>

        <div className="space-y-4">
          {/* Protein */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-400">Proteína</span>
              <span className="text-sm font-semibold text-blue-400">
                {nutritionPlan.macros.protein}g
              </span>
            </div>
            <Progress value={proteinProgress} className="h-2 bg-gray-800" />
          </div>

          {/* Carbs */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-400">Carboidratos</span>
              <span className="text-sm font-semibold text-green-400">
                {nutritionPlan.macros.carbs}g
              </span>
            </div>
            <Progress value={carbsProgress} className="h-2 bg-gray-800" />
          </div>

          {/* Fats */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-gray-400">Gorduras</span>
              <span className="text-sm font-semibold text-yellow-400">
                {nutritionPlan.macros.fats}g
              </span>
            </div>
            <Progress value={fatsProgress} className="h-2 bg-gray-800" />
          </div>
        </div>
      </Card>

      {/* Meals Card */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-cyan-500/30 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Apple className="w-5 h-5 text-cyan-400" />
          <h3 className="text-lg font-semibold text-white">Refeições de Hoje</h3>
        </div>

        <div className="space-y-3">
          {nutritionPlan.meals.map((meal) => {
            const mealTypeLabels = {
              breakfast: 'Café da Manhã',
              lunch: 'Almoço',
              dinner: 'Jantar',
              snack: 'Lanche'
            };

            return (
              <div
                key={meal.id}
                className="p-4 rounded-lg bg-gray-800/50 border border-gray-700/50 hover:border-cyan-500/30 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold text-white">{meal.name}</p>
                    <p className="text-xs text-gray-400">{mealTypeLabels[meal.type]}</p>
                  </div>
                  <span className="text-sm font-semibold text-cyan-400">
                    {meal.calories} cal
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-2">{meal.description}</p>
                <div className="flex gap-4 text-xs text-gray-400">
                  <span>P: {meal.protein}g</span>
                  <span>C: {meal.carbs}g</span>
                  <span>G: {meal.fats}g</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
