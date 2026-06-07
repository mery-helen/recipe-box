import { Component, signal } from '@angular/core';
import { Recipe } from './features/recipes/recipe.model';
import { RecipeListComponent } from './features/recipes/components/recipe-list/recipe-list.component';
import { RecipeDetailComponent } from './features/recipes/components/recipe-detail/recipe-detail.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RecipeListComponent, RecipeDetailComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  recipes = signal<Recipe[]>([
    {
      id: '1',
      title: 'Lasanha de Berinjela',
      description: 'Uma alternativa saudável, leve e extremamente saborosa à lasanha tradicional.',
      ingredients: [
        '3 berinjelas grandes fatiadas',
        '500g de molho de tomate caseiro',
        '300g de queijo muçarela fatia',
        'Azeite de oliva, sal e orégano a gosto'
      ],
      instructions: '1. Grelhe as fatias de berinjela com azeite e sal.\n2. Em um refratário, faça camadas de molho, berinjela e queijo.\n3. Finalize com queijo e orégano, e asse a 200°C por 25 minutos.',
      difficulty: 'facil',
    },
    {
      id: '2',
      title: 'Bolo de Chocolate Fofinho',
      description: 'A receita clássica definitiva para aquele café da tarde especial.',
      ingredients: [
        '2 xícaras de farinha de trigo',
        '1 xícara de açúcar',
        '1 xícara de chocolate em pó',
        '3 ovos',
        '1 xícara de óleo',
        '1 xícara de água fervendo',
        '1 colher de sopa de fermento'
      ],
      instructions: '1. Bata os líquidos e o açúcar no liquidificador.\n2. Misture os secos delicadamente.\n3. Adicione a água fervendo por último e o fermento.\n4. Asse em forno médio pré-aquecido por 40 minutos.',
      difficulty: 'medio',
    },
    {
      id: '3',
      title: 'Risoto de Cogumelos Shimeji',
      description: 'Cremoso, sofisticado e reconfortante, perfeito para um jantar especial.',
      ingredients: [
        '1 xícara de arroz arbóreo',
        '200g de cogumelos shimeji frescos',
        '1/2 cebola picadinha',
        '50ml de vinho branco seco',
        '1L de caldo de legumes quente',
        '2 colheres de sopa de manteiga',
        '50g de queijo parmesão ralado'
      ],
      instructions: '1. Refogue a cebola e o shimeji com manteiga.\n2. Adicione o arroz arbóreo e o vinho. Deixe evaporar.\n3. Adicione o caldo quente aos poucos, mexendo sempre.\n4. Finalize com manteiga gelada e parmesão ralado para dar cremosidade.',
      difficulty: 'dificil',
    }
  ]);

  selectedRecipe = signal<Recipe | null>(null);

  selectRecipe(recipe: Recipe) {
    this.selectedRecipe.set(recipe);
  }
}

