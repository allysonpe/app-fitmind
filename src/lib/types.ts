// Types for FitMind AI

export type Gender = 'male' | 'female' | 'other';
export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced';
export type Goal = 'lose_weight' | 'build_muscle' | 'get_toned' | 'improve_mobility' | 'general_fitness';
export type WorkoutMode = 'home' | 'gym' | 'mobility' | 'yoga';
export type MuscleGroup = 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'core' | 'full_body';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  height: number; // cm
  weight: number; // kg
  fitnessLevel: FitnessLevel;
  goal: Goal;
  workoutMode: WorkoutMode;
  createdAt: Date;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  sets: number;
  reps: string;
  rest: number; // seconds
  videoUrl?: string;
  description: string;
  instructions?: string; // Instruções detalhadas para execução
  difficulty: FitnessLevel;
}

export interface Workout {
  id: string;
  name: string;
  duration: number; // minutes
  exercises: Exercise[];
  caloriesBurned: number;
  difficulty: FitnessLevel;
  mode: WorkoutMode;
}

export interface Meal {
  id: string;
  name: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fats: number; // grams
  description: string;
  imageUrl?: string;
}

export interface NutritionPlan {
  id: string;
  dailyCalories: number;
  meals: Meal[];
  macros: {
    protein: number;
    carbs: number;
    fats: number;
  };
}

export interface ProgressData {
  date: Date;
  weight: number;
  bodyFat?: number;
  caloriesBurned: number;
  workoutsCompleted: number;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
