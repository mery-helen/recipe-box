import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Recipe } from '../../recipe.model';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './recipe-detail.component.html',
  styleUrl: './recipe-detail.component.css'
})
export class RecipeDetailComponent {
  @Input() recipe: Recipe | null = null;
}
