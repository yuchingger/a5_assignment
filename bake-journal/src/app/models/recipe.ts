export type Category = 'Cookies' | 'Cakes' | 'Bread' | 'Pies & tarts' | 'Other';
export type Unit = 'cup' | 'tbsp' | 'tsp' | 'g' | 'ml' | 'piece';

export interface Ingredient {
  amount: number;
  unit: Unit;
  name: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: Category;
  makes: number;
  makesLabel: string;
  minutes: number;
  ingredients: Ingredient[];
  steps: string[];
  coverPhoto?: string;
  createdAt: number;
  updatedAt: number;
}