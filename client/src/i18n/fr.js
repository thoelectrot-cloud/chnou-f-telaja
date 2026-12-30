export default {
  htmlLang: 'fr',
  dir: 'ltr',
  comma: ', ',

  logo: 't-tlaja',
  title: ['Chno f', 't-tlaja', '?'],
  subtitle: 'Écris ce que tu as à la maison, on te propose 2 recettes faciles et rapides.',

  inputLabel: 'Tu as quoi ?',
  placeholder: 'œufs, tomates, pain, oignon...',
  timeQuestion: 'Combien de temps ?',
  mealQuestion: 'Quel repas ?',
  minutes: (n) => `${n} min`,
  meals: { ftor: 'Petit-déj', ghda: 'Déjeuner', '3cha': 'Dîner' },
  submit: 'Donne-moi la recette !',
  surprise: 'Surprends-moi',
  surpriseList: ['œufs', 'tomates', 'pain', 'oignon', 'pommes de terre', 'poulet', 'thon', 'fromage', 'carottes', 'poivron', 'lentilles', 'riz', 'courgette', 'olives'],

  emptyTitle: ['Le frigo', 'est vide !'],
  emptyText: "Tu n'as rien écrit. Ajoute au moins un ingrédient, comme des œufs ou des tomates.",
  quickAdd: { egg: 'œufs', tomato: 'tomates', bread: 'pain' },
  errors: {
    empty: 'Écris au moins un ingrédient',
    notFood: "Je n'ai pas trouvé d'aliment. Écris quelque chose qui se mange",
    server: 'Il y a eu un problème. Réessaie',
  },

  loadingTitle: 'On fouille dans le frigo...',
  loadingText: 'Un petit instant, la recette arrive.',
  cancel: 'Annuler',

  resultsTitle: 'Voilà tes 2 recettes !',
  editIngredients: 'Changer les ingrédients',
  ingredients: 'Ingrédients',
  steps: 'Préparation',
  copy: 'Copier la recette',
  copied: 'Copié !',
  copyFailed: 'Copie impossible',
};
