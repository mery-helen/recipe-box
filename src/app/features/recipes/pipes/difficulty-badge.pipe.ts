import { Pipe, PipeTransform } from '@angular/core';
import { DifficultyLevel } from '../recipe.model';

// Estrutura que o Pipe vai retornar com as informações do nível de dificuldade
export interface DifficultyBadge {
  emoji: string;
  label: string;
  cssClass: string;
}

// Mapa que associa cada nível de dificuldade à sua representação visual
const DIFFICULTY_MAP: Record<DifficultyLevel, DifficultyBadge> = {
  facil:   { emoji: '🌱', label: 'Fácil',   cssClass: 'badge--easy'   },
  medio:   { emoji: '🔥', label: 'Médio',   cssClass: 'badge--medium' },
  dificil: { emoji: '💎', label: 'Difícil', cssClass: 'badge--hard'   },
};

@Pipe({
  name: 'difficultyBadge',
  standalone: true,  // ← Pipe standalone: sem necessidade de NgModule!
  pure: true,        // ← Pure pipe: o Angular só re-executa se o input mudar
})
export class DifficultyBadgePipe implements PipeTransform {
  // O método transform recebe o valor e retorna o objeto DifficultyBadge.
  // Caso o valor seja inválido, retorna um fallback seguro.
  transform(value: DifficultyLevel | string | null | undefined): DifficultyBadge {
    if (!value) {
      return { emoji: '❓', label: 'Desconhecido', cssClass: 'badge--unknown' };
    }
    return DIFFICULTY_MAP[value as DifficultyLevel] ?? {
      emoji: '❓',
      label: value,
      cssClass: 'badge--unknown',
    };
  }
}
