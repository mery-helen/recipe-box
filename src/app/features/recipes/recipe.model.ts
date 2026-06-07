export type DifficultyLevel = 'facil' | 'medio' | 'dificil';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string;
  difficulty: DifficultyLevel;
}
