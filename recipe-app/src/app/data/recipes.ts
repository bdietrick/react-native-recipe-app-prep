export type Recipe = {
  name: string
  ingredients?: string[]
  instructions?: string[]
}

export const sampleRecipes: Recipe[] = [
  {
    name: 'Banana Pancakes',
    ingredients: ['flour', 'milk', 'egg'],
    instructions: ['Mix ingredients', 'Cook on skillet'],
  },
  {
    name: 'Tomato Soup',
    ingredients: ['tomatoes', 'onion', 'garlic'],
    instructions: ['Chop vegetables', 'Simmer in pot'],
  },
]
