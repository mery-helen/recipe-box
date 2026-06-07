import { Component, input, output } from '@angular/core';
import { Recipe } from '../../recipe.model';
import { DifficultyBadgePipe } from '../../pipes/difficulty-badge.pipe';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [DifficultyBadgePipe],
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css'
})
export class RecipeListComponent {
  recipes = input.required<Recipe[]>();
  selectedRecipeId = input<string | null>(null);
  selectRecipe = output<Recipe>();

  onSelect(recipe: Recipe) {
    this.selectRecipe.emit(recipe);
  }
}
