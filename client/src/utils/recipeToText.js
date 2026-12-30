// The text that "Copy recipe" puts in the clipboard.
export function recipeToText(recipe, t) {
  return [
    `${recipe.name} (${t.minutes(recipe.minutes)})`,
    '',
    t.ingredients,
    ...recipe.ingredients.map((item) => `- ${item.name}: ${item.quantity}`),
    '',
    t.steps,
    ...recipe.steps.map((step, i) => `${i + 1}. ${step}`),
  ].join('\n');
}
