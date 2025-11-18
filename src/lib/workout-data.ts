import { Exercise, Workout, Meal, NutritionPlan } from './types';

// Base de dados completa de exercícios profissionais
export const exercises: Exercise[] = [
  // PEITO
  {
    id: '1',
    name: 'Supino Reto com Barra',
    muscleGroup: 'chest',
    sets: 4,
    reps: '8-12',
    rest: 90,
    description: 'Exercício fundamental para desenvolvimento do peitoral maior. Posicione-se no banco com os pés firmes no chão, desça a barra controladamente até tocar o peito e empurre explosivamente.',
    difficulty: 'intermediate'
  },
  {
    id: '2',
    name: 'Flexões (Push-ups)',
    muscleGroup: 'chest',
    sets: 3,
    reps: '12-15',
    rest: 60,
    description: 'Exercício clássico de peso corporal para peito, ombros e tríceps. Mantenha o core ativado e desça até o peito quase tocar o chão.',
    difficulty: 'beginner'
  },
  {
    id: '3',
    name: 'Crucifixo com Halteres',
    muscleGroup: 'chest',
    sets: 3,
    reps: '10-12',
    rest: 60,
    description: 'Isolamento do peitoral com amplitude completa. Abra os braços em arco até sentir alongamento no peito, depois contraia trazendo os halteres de volta.',
    difficulty: 'intermediate'
  },
  {
    id: '4',
    name: 'Supino Inclinado',
    muscleGroup: 'chest',
    sets: 4,
    reps: '8-10',
    rest: 90,
    description: 'Foca na porção superior do peitoral. Banco inclinado a 30-45 graus, movimento controlado com ênfase na contração do peitoral superior.',
    difficulty: 'intermediate'
  },

  // COSTAS
  {
    id: '5',
    name: 'Levantamento Terra (Deadlift)',
    muscleGroup: 'back',
    sets: 4,
    reps: '6-8',
    rest: 120,
    description: 'Rei dos exercícios compostos. Trabalha toda a cadeia posterior. Mantenha coluna neutra, peito para cima, puxe com as pernas e finalize com glúteos.',
    difficulty: 'advanced'
  },
  {
    id: '6',
    name: 'Barra Fixa (Pull-up)',
    muscleGroup: 'back',
    sets: 4,
    reps: '6-10',
    rest: 90,
    description: 'Exercício completo para dorsais, trapézio e bíceps. Pegada pronada, puxe até o queixo passar a barra, desça controladamente.',
    difficulty: 'intermediate'
  },
  {
    id: '7',
    name: 'Remada Curvada com Barra',
    muscleGroup: 'back',
    sets: 4,
    reps: '8-12',
    rest: 90,
    description: 'Desenvolvimento de espessura das costas. Incline o tronco a 45 graus, puxe a barra até o abdômen, contraia as escápulas.',
    difficulty: 'intermediate'
  },
  {
    id: '8',
    name: 'Remada Unilateral com Halter',
    muscleGroup: 'back',
    sets: 3,
    reps: '10-12 cada',
    rest: 60,
    description: 'Trabalho unilateral para correção de assimetrias. Apoie-se no banco, puxe o halter até a cintura com cotovelo próximo ao corpo.',
    difficulty: 'beginner'
  },
  {
    id: '9',
    name: 'Pulldown na Polia',
    muscleGroup: 'back',
    sets: 3,
    reps: '12-15',
    rest: 60,
    description: 'Isolamento dos dorsais. Puxe a barra até o peito, contraia as escápulas, retorne controladamente.',
    difficulty: 'beginner'
  },

  // PERNAS
  {
    id: '10',
    name: 'Agachamento Livre (Back Squat)',
    muscleGroup: 'legs',
    sets: 4,
    reps: '8-12',
    rest: 120,
    description: 'Exercício fundamental para pernas. Barra nas costas, desça até coxas paralelas ao chão, mantenha joelhos alinhados com os pés.',
    difficulty: 'intermediate'
  },
  {
    id: '11',
    name: 'Agachamento Sumô',
    muscleGroup: 'legs',
    sets: 4,
    reps: '12-15',
    rest: 90,
    description: 'Variação com ênfase em glúteos e adutores. Pés afastados, pontas viradas para fora, desça mantendo tronco ereto.',
    difficulty: 'beginner'
  },
  {
    id: '12',
    name: 'Leg Press 45°',
    muscleGroup: 'legs',
    sets: 4,
    reps: '12-15',
    rest: 90,
    description: 'Desenvolvimento de quadríceps e glúteos com carga controlada. Desça até 90 graus, empurre com força pelos calcanhares.',
    difficulty: 'beginner'
  },
  {
    id: '13',
    name: 'Avanço (Lunges)',
    muscleGroup: 'legs',
    sets: 3,
    reps: '12 cada perna',
    rest: 60,
    description: 'Exercício unilateral para equilíbrio e força. Dê um passo à frente, desça até joelho traseiro quase tocar o chão.',
    difficulty: 'intermediate'
  },
  {
    id: '14',
    name: 'Stiff (Levantamento Romeno)',
    muscleGroup: 'legs',
    sets: 4,
    reps: '10-12',
    rest: 90,
    description: 'Foco em posteriores de coxa e glúteos. Mantenha pernas levemente flexionadas, desça a barra deslizando pelas coxas.',
    difficulty: 'intermediate'
  },
  {
    id: '15',
    name: 'Cadeira Extensora',
    muscleGroup: 'legs',
    sets: 3,
    reps: '12-15',
    rest: 60,
    description: 'Isolamento de quadríceps. Estenda as pernas completamente, contraia no topo, retorne controladamente.',
    difficulty: 'beginner'
  },
  {
    id: '16',
    name: 'Mesa Flexora',
    muscleGroup: 'legs',
    sets: 3,
    reps: '12-15',
    rest: 60,
    description: 'Isolamento de posteriores de coxa. Flexione as pernas trazendo calcanhares em direção aos glúteos.',
    difficulty: 'beginner'
  },

  // OMBROS
  {
    id: '17',
    name: 'Desenvolvimento com Barra',
    muscleGroup: 'shoulders',
    sets: 4,
    reps: '8-12',
    rest: 90,
    description: 'Exercício composto para deltoides. Empurre a barra acima da cabeça, contraia no topo, desça controladamente.',
    difficulty: 'intermediate'
  },
  {
    id: '18',
    name: 'Desenvolvimento com Halteres',
    muscleGroup: 'shoulders',
    sets: 4,
    reps: '10-12',
    rest: 90,
    description: 'Maior amplitude de movimento que a barra. Empurre os halteres acima da cabeça, palmas para frente.',
    difficulty: 'intermediate'
  },
  {
    id: '19',
    name: 'Elevação Lateral',
    muscleGroup: 'shoulders',
    sets: 3,
    reps: '12-15',
    rest: 60,
    description: 'Isolamento do deltoide lateral. Eleve os halteres lateralmente até altura dos ombros, cotovelos levemente flexionados.',
    difficulty: 'beginner'
  },
  {
    id: '20',
    name: 'Elevação Frontal',
    muscleGroup: 'shoulders',
    sets: 3,
    reps: '12-15',
    rest: 60,
    description: 'Foco no deltoide anterior. Eleve o halter ou barra à frente até altura dos ombros.',
    difficulty: 'beginner'
  },
  {
    id: '21',
    name: 'Crucifixo Inverso',
    muscleGroup: 'shoulders',
    sets: 3,
    reps: '12-15',
    rest: 60,
    description: 'Trabalha deltoide posterior. Incline o tronco, abra os braços lateralmente como um crucifixo.',
    difficulty: 'intermediate'
  },

  // BRAÇOS
  {
    id: '22',
    name: 'Rosca Direta com Barra',
    muscleGroup: 'arms',
    sets: 3,
    reps: '10-12',
    rest: 60,
    description: 'Exercício clássico para bíceps. Cotovelos fixos, flexione os braços trazendo a barra até o peito.',
    difficulty: 'beginner'
  },
  {
    id: '23',
    name: 'Rosca Alternada com Halteres',
    muscleGroup: 'arms',
    sets: 3,
    reps: '10-12 cada',
    rest: 60,
    description: 'Trabalho unilateral de bíceps. Alterne os braços, rotacionando o punho durante a subida.',
    difficulty: 'beginner'
  },
  {
    id: '24',
    name: 'Rosca Martelo',
    muscleGroup: 'arms',
    sets: 3,
    reps: '12-15',
    rest: 60,
    description: 'Foca em braquial e braquiorradial. Mantenha palmas voltadas uma para outra durante todo movimento.',
    difficulty: 'beginner'
  },
  {
    id: '25',
    name: 'Tríceps Testa (Skull Crusher)',
    muscleGroup: 'arms',
    sets: 3,
    reps: '10-12',
    rest: 60,
    description: 'Isolamento de tríceps. Deitado, desça a barra em direção à testa, estenda os braços.',
    difficulty: 'intermediate'
  },
  {
    id: '26',
    name: 'Tríceps Corda na Polia',
    muscleGroup: 'arms',
    sets: 3,
    reps: '12-15',
    rest: 60,
    description: 'Extensão de tríceps com corda. Empurre para baixo, abra as pontas da corda no final do movimento.',
    difficulty: 'beginner'
  },
  {
    id: '27',
    name: 'Mergulho em Paralelas (Dips)',
    muscleGroup: 'arms',
    sets: 3,
    reps: '8-12',
    rest: 90,
    description: 'Exercício composto para tríceps e peito. Desça até cotovelos a 90 graus, empurre para cima.',
    difficulty: 'intermediate'
  },

  // CORE/ABDÔMEN
  {
    id: '28',
    name: 'Prancha (Plank)',
    muscleGroup: 'core',
    sets: 3,
    reps: '45-60s',
    rest: 45,
    description: 'Exercício isométrico fundamental. Mantenha corpo alinhado, core contraído, sem deixar quadril cair.',
    difficulty: 'beginner'
  },
  {
    id: '29',
    name: 'Abdominal Crunch',
    muscleGroup: 'core',
    sets: 3,
    reps: '15-20',
    rest: 45,
    description: 'Isolamento do reto abdominal. Deitado, eleve tronco contraindo abdômen, não puxe o pescoço.',
    difficulty: 'beginner'
  },
  {
    id: '30',
    name: 'Elevação de Pernas',
    muscleGroup: 'core',
    sets: 3,
    reps: '12-15',
    rest: 60,
    description: 'Foco em abdômen inferior. Deitado ou pendurado, eleve pernas até 90 graus, desça controladamente.',
    difficulty: 'intermediate'
  },
  {
    id: '31',
    name: 'Russian Twist',
    muscleGroup: 'core',
    sets: 3,
    reps: '20 total',
    rest: 45,
    description: 'Trabalha oblíquos. Sentado com pés elevados, gire o tronco alternando lados com peso nas mãos.',
    difficulty: 'intermediate'
  },
  {
    id: '32',
    name: 'Mountain Climbers',
    muscleGroup: 'core',
    sets: 3,
    reps: '30s',
    rest: 45,
    description: 'Exercício dinâmico para core e cardio. Posição de prancha, alterne joelhos em direção ao peito rapidamente.',
    difficulty: 'intermediate'
  },

  // CORPO INTEIRO / FUNCIONAIS
  {
    id: '33',
    name: 'Burpees',
    muscleGroup: 'full_body',
    sets: 3,
    reps: '10-15',
    rest: 90,
    description: 'Exercício de alta intensidade para corpo inteiro. Agachamento, prancha, flexão, salto. Movimento explosivo.',
    difficulty: 'advanced'
  },
  {
    id: '34',
    name: 'Kettlebell Swing',
    muscleGroup: 'full_body',
    sets: 4,
    reps: '15-20',
    rest: 60,
    description: 'Movimento balístico para posterior. Impulsione o kettlebell com quadril, não com braços.',
    difficulty: 'intermediate'
  },
  {
    id: '35',
    name: 'Thruster',
    muscleGroup: 'full_body',
    sets: 3,
    reps: '10-12',
    rest: 90,
    description: 'Agachamento frontal + desenvolvimento. Movimento fluido e explosivo, trabalha corpo inteiro.',
    difficulty: 'advanced'
  },
  {
    id: '36',
    name: 'Farmer Walk',
    muscleGroup: 'full_body',
    sets: 3,
    reps: '30-40m',
    rest: 60,
    description: 'Carregamento de peso. Segure halteres pesados e caminhe, mantendo postura ereta e core ativado.',
    difficulty: 'intermediate'
  }
];

// Treinos completos e profissionais
export const workouts: Workout[] = [
  {
    id: 'w1',
    name: 'Peito e Tríceps - Hipertrofia',
    duration: 60,
    exercises: [exercises[0], exercises[2], exercises[3], exercises[24], exercises[25], exercises[26]],
    caloriesBurned: 420,
    difficulty: 'intermediate',
    mode: 'gym'
  },
  {
    id: 'w2',
    name: 'Costas e Bíceps - Força',
    duration: 65,
    exercises: [exercises[4], exercises[5], exercises[6], exercises[8], exercises[21], exercises[22], exercises[23]],
    caloriesBurned: 450,
    difficulty: 'advanced',
    mode: 'gym'
  },
  {
    id: 'w3',
    name: 'Pernas Completo - Massa',
    duration: 70,
    exercises: [exercises[9], exercises[11], exercises[13], exercises[14], exercises[15]],
    caloriesBurned: 520,
    difficulty: 'intermediate',
    mode: 'gym'
  },
  {
    id: 'w4',
    name: 'Ombros e Abdômen',
    duration: 50,
    exercises: [exercises[16], exercises[17], exercises[18], exercises[19], exercises[27], exercises[29], exercises[30]],
    caloriesBurned: 380,
    difficulty: 'intermediate',
    mode: 'gym'
  },
  {
    id: 'w5',
    name: 'Full Body - Casa',
    duration: 45,
    exercises: [exercises[1], exercises[10], exercises[12], exercises[27], exercises[28], exercises[31]],
    caloriesBurned: 350,
    difficulty: 'beginner',
    mode: 'home'
  },
  {
    id: 'w6',
    name: 'HIIT Funcional',
    duration: 35,
    exercises: [exercises[32], exercises[33], exercises[31], exercises[29]],
    caloriesBurned: 400,
    difficulty: 'advanced',
    mode: 'home'
  },
  {
    id: 'w7',
    name: 'Mobilidade e Flexibilidade',
    duration: 30,
    exercises: [exercises[27], exercises[28]],
    caloriesBurned: 150,
    difficulty: 'beginner',
    mode: 'mobility'
  }
];

// Refeições completas e balanceadas
export const meals: Meal[] = [
  {
    id: 'm1',
    name: 'Omelete Proteica com Aveia',
    type: 'breakfast',
    calories: 450,
    protein: 32,
    carbs: 48,
    fats: 14,
    description: '3 ovos inteiros + 2 claras, 50g aveia, banana, canela'
  },
  {
    id: 'm2',
    name: 'Panqueca de Banana e Whey',
    type: 'breakfast',
    calories: 380,
    protein: 28,
    carbs: 52,
    fats: 8,
    description: '2 ovos, 1 banana, 1 scoop whey, aveia, mel'
  },
  {
    id: 'm3',
    name: 'Frango Grelhado com Batata Doce',
    type: 'lunch',
    calories: 520,
    protein: 48,
    carbs: 58,
    fats: 12,
    description: '200g peito de frango, 200g batata doce, brócolis, azeite'
  },
  {
    id: 'm4',
    name: 'Salmão com Arroz Integral',
    type: 'lunch',
    calories: 580,
    protein: 42,
    carbs: 52,
    fats: 24,
    description: '180g salmão, 150g arroz integral, aspargos, limão'
  },
  {
    id: 'm5',
    name: 'Carne Magra com Quinoa',
    type: 'dinner',
    calories: 540,
    protein: 46,
    carbs: 48,
    fats: 18,
    description: '200g patinho, 120g quinoa, salada verde, azeite'
  },
  {
    id: 'm6',
    name: 'Tilápia com Legumes',
    type: 'dinner',
    calories: 420,
    protein: 44,
    carbs: 38,
    fats: 10,
    description: '200g tilápia, mix de legumes grelhados, batata inglesa'
  },
  {
    id: 'm7',
    name: 'Iogurte Grego com Frutas',
    type: 'snack',
    calories: 220,
    protein: 18,
    carbs: 28,
    fats: 6,
    description: '200g iogurte grego, frutas vermelhas, granola, mel'
  },
  {
    id: 'm8',
    name: 'Shake Pós-Treino',
    type: 'snack',
    calories: 280,
    protein: 32,
    carbs: 35,
    fats: 4,
    description: '1 scoop whey, banana, aveia, pasta amendoim, leite'
  },
  {
    id: 'm9',
    name: 'Sanduíche Natural Proteico',
    type: 'snack',
    calories: 320,
    protein: 26,
    carbs: 38,
    fats: 8,
    description: 'Pão integral, frango desfiado, queijo cottage, alface, tomate'
  },
  {
    id: 'm10',
    name: 'Pasta de Amendoim com Banana',
    type: 'snack',
    calories: 240,
    protein: 12,
    carbs: 32,
    fats: 10,
    description: '2 colheres pasta amendoim integral, 1 banana média'
  }
];

// Plano nutricional completo
export const sampleNutritionPlan: NutritionPlan = {
  id: 'np1',
  dailyCalories: 2400,
  meals: [meals[0], meals[2], meals[7], meals[4], meals[6]],
  macros: {
    protein: 180,
    carbs: 240,
    fats: 70
  }
};

// Respostas da IA em português
export const aiResponses = {
  greeting: "Olá! 💪 Sou seu coach FitMind AI. Pronto para conquistar seus objetivos fitness hoje?",
  motivation: [
    "Você está arrasando! Continue assim! 🔥",
    "Cada repetição conta! Você consegue! 💪",
    "Lembre-se do porquê você começou. Vamos lá! 🚀",
    "Seu eu do futuro vai te agradecer! 💯",
    "A dor é temporária, o orgulho é eterno! ⚡",
    "Você é mais forte do que pensa! 🦁"
  ],
  tips: [
    "💡 Dica: Mantenha-se hidratado! Beba 3-4 litros de água por dia.",
    "💡 Dica: Sono de qualidade é crucial para recuperação. Durma 7-9 horas!",
    "💡 Dica: Sobrecarga progressiva é a chave. Aumente peso ou reps gradualmente.",
    "💡 Dica: Não pule o aquecimento! Previne lesões e melhora performance.",
    "💡 Dica: Proteína é essencial. Consuma 1.6-2.2g por kg de peso corporal.",
    "💡 Dica: Consistência vence intensidade. Treinos regulares trazem resultados!"
  ]
};
