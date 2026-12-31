// ============================================================================
// EXAMPLE RECIPES: 2 for each language
//
// The app shows them when there is no Groq key, with a yellow note that says so.
// So everybody can try the app. They have the same shape as the recipes of the AI.
// ============================================================================
export const SAMPLES = {
  dz: [
    {
      name: 'Bayd b maticha', minutes: 10, art: 'eggs',
      ingredients: [
        { name: 'Bayd', quantity: '3', icon: 'egg' },
        { name: 'Maticha', quantity: '2', icon: 'tomato' },
        { name: 'Basla', quantity: '1', icon: 'onion' },
        { name: 'Zit l-3oud', quantity: '2 m3ale9', icon: 'oil' },
        { name: 'Kamoun', quantity: 'nos m3il9a', icon: 'spice' },
        { name: 'Khobz', quantity: '1', icon: 'bread' },
      ],
      steps: [
        '9ette3 l-basla w 9elliha f zit l-3oud, 2 d9aye9.',
        'Zid maticha m7kouka, kamoun w mel7a. Khelliha ttib 5 d9aye9.',
        'Herres l-bayd fo9ha w ghetti l-me9la 3 d9aye9.',
        '9eddemha skhouna m3a l-khobz.',
      ],
    },
    {
      name: 'Khobz m9elli b l-bayd', minutes: 8, art: 'toast',
      ingredients: [
        { name: 'Khobz', quantity: '4 trafat', icon: 'bread' },
        { name: 'Bayd', quantity: '2', icon: 'egg' },
        { name: 'Basla', quantity: 'nos', icon: 'onion' },
        { name: 'M3dnous', quantity: 'chwiya', icon: 'herb' },
        { name: 'Zit l-3oud', quantity: '3 m3ale9', icon: 'oil' },
        { name: 'Maticha', quantity: '1', icon: 'tomato' },
      ],
      steps: [
        'Khfe9 l-bayd m3a basla m7kouka, m3dnous w mel7a.',
        'Ghettes trafat d l-khobz f l-bayd mn jouj jwayeh.',
        '9ellihom 3 d9aye9 l kol jiha, 7ta ywelliw dehbiyin.',
        '9eddemhom m3a maticha m9ett3a.',
      ],
    },
  ],
  fr: [
    {
      name: 'Œufs à la tomate', minutes: 10, art: 'eggs',
      ingredients: [
        { name: 'Œufs', quantity: '3', icon: 'egg' },
        { name: 'Tomates', quantity: '2', icon: 'tomato' },
        { name: 'Oignon', quantity: '1', icon: 'onion' },
        { name: "Huile d'olive", quantity: '2 c. à s.', icon: 'oil' },
        { name: 'Cumin', quantity: '½ c. à c.', icon: 'spice' },
        { name: 'Pain', quantity: '1', icon: 'bread' },
      ],
      steps: [
        "Émince l'oignon et fais-le revenir 2 minutes dans l'huile d'olive.",
        'Ajoute les tomates râpées, le cumin et du sel. Laisse cuire 5 minutes.',
        'Casse les œufs dessus et couvre 3 minutes.',
        'Sers bien chaud avec le pain.',
      ],
    },
    {
      name: 'Pain doré salé', minutes: 8, art: 'toast',
      ingredients: [
        { name: 'Pain', quantity: '4 tranches', icon: 'bread' },
        { name: 'Œufs', quantity: '2', icon: 'egg' },
        { name: 'Oignon', quantity: '½', icon: 'onion' },
        { name: 'Persil', quantity: 'un peu', icon: 'herb' },
        { name: "Huile d'olive", quantity: '3 c. à s.', icon: 'oil' },
        { name: 'Tomate', quantity: '1', icon: 'tomato' },
      ],
      steps: [
        "Bats les œufs avec l'oignon râpé, le persil et du sel.",
        "Trempe les tranches de pain dans l'œuf, des deux côtés.",
        'Fais-les dorer 3 minutes de chaque côté.',
        'Sers avec la tomate coupée.',
      ],
    },
  ],
  ar: [
    {
      name: 'بيض بالطماطم', minutes: 10, art: 'eggs',
      ingredients: [
        { name: 'بيض', quantity: '3', icon: 'egg' },
        { name: 'طماطم', quantity: '2', icon: 'tomato' },
        { name: 'بصل', quantity: '1', icon: 'onion' },
        { name: 'زيت الزيتون', quantity: 'ملعقتان', icon: 'oil' },
        { name: 'كمون', quantity: 'نصف ملعقة', icon: 'spice' },
        { name: 'خبز', quantity: '1', icon: 'bread' },
      ],
      steps: [
        'قطّع البصل واقلِه دقيقتين في زيت الزيتون.',
        'أضف الطماطم المبشورة والكمون والملح، واتركها تطهى 5 دقائق.',
        'اكسر البيض فوقها وغطِّ المقلاة 3 دقائق.',
        'قدّمها ساخنة مع الخبز.',
      ],
    },
    {
      name: 'خبز مقلي بالبيض', minutes: 8, art: 'toast',
      ingredients: [
        { name: 'خبز', quantity: '4 شرائح', icon: 'bread' },
        { name: 'بيض', quantity: '2', icon: 'egg' },
        { name: 'بصل', quantity: 'نصف', icon: 'onion' },
        { name: 'بقدونس', quantity: 'قليل', icon: 'herb' },
        { name: 'زيت الزيتون', quantity: '3 ملاعق', icon: 'oil' },
        { name: 'طماطم', quantity: '1', icon: 'tomato' },
      ],
      steps: [
        'اخفق البيض مع البصل المبشور والبقدونس والملح.',
        'اغمس شرائح الخبز في البيض من الجهتين.',
        'اقلِها 3 دقائق لكل جهة حتى تصبح ذهبية.',
        'قدّمها مع الطماطم المقطعة.',
      ],
    },
  ],
};
