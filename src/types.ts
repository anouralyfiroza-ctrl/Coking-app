export interface Ingredient {
  name: string;
  amount: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  ingredients: Ingredient[];
  instructions: string[];
  imageUrl: string;
}
