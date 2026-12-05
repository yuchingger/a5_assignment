export type Unit = 'cup' | 'tbsp' | 'tsp' | 'g' | 'kg' | 'ml' | 'l' | 'oz' | 'lb';

export interface Ingredient {
  amount?: number; 
  unit?: Unit; 
  name: string;
}

export interface Recipe {
  id: string;
  name: string;
  makes: number;  
  makesLabel: string;
  minutes: number; 
  ingredients: Ingredient[];
  steps: string[];
  coverPhoto?: string;
  createdAt: number;
  updatedAt: number;
}
