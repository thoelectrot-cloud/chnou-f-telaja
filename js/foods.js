// Our word list: every food in Darija, French and Arabic.
// The AI only answers with the name on the left ("egg"). We choose the word on the screen.
// A word is wrong or missing? Change it here, nowhere else.
export const FOODS = {
  // Vegetables
  tomato: { dz: 'maticha', fr: 'tomates', ar: 'طماطم' },
  onion: { dz: 'basla', fr: 'oignons', ar: 'بصل' },
  potato: { dz: 'btata', fr: 'pommes de terre', ar: 'بطاطس' },
  carrot: { dz: 'khizzou', fr: 'carottes', ar: 'جزر' },
  garlic: { dz: 'touma', fr: 'ail', ar: 'ثوم' },
  green_pepper: { dz: 'felfla khedra', fr: 'poivron vert', ar: 'فلفل أخضر' },
  red_pepper: { dz: 'felfla 7emra', fr: 'poivron rouge', ar: 'فلفل أحمر' },
  yellow_pepper: { dz: 'felfla sefra', fr: 'poivron jaune', ar: 'فلفل أصفر' },
  hot_pepper: { dz: 'felfla 7arra', fr: 'piment', ar: 'فلفل حار' },
  zucchini: { dz: '9er3a khedra', fr: 'courgettes', ar: 'كوسة' },
  pumpkin: { dz: '9er3a 7emra', fr: 'potiron', ar: 'يقطين' },
  eggplant: { dz: 'denjal', fr: 'aubergines', ar: 'باذنجان' },
  cucumber: { dz: 'khyar', fr: 'concombre', ar: 'خيار' },
  lettuce: { dz: 'khess', fr: 'laitue', ar: 'خس' },
  cabbage: { dz: 'mkewwer', fr: 'chou', ar: 'ملفوف' },
  cauliflower: { dz: 'chifleur', fr: 'chou-fleur', ar: 'قرنبيط' },
  broccoli: { dz: 'brokoli', fr: 'brocoli', ar: 'بروكلي' },
  turnip: { dz: 'left', fr: 'navets', ar: 'لفت' },
  beetroot: { dz: 'barba', fr: 'betterave', ar: 'شمندر' },
  radish: { dz: 'fjel', fr: 'radis', ar: 'فجل' },
  peas: { dz: 'jelbana', fr: 'petits pois', ar: 'بازلاء' },
  green_beans: { dz: 'loubia khedra', fr: 'haricots verts', ar: 'فاصوليا خضراء' },
  fava_beans: { dz: 'foul', fr: 'fèves', ar: 'فول' },
  artichoke: { dz: '9o9', fr: 'artichauts', ar: 'خرشوف' },
  fennel: { dz: 'besbas', fr: 'fenouil', ar: 'شمر' },
  spinach: { dz: 'sabanikh', fr: 'épinards', ar: 'سبانخ' },
  chard: { dz: 'selq', fr: 'blettes', ar: 'سلق' },
  leek: { dz: 'porro', fr: 'poireaux', ar: 'كراث' },
  okra: { dz: 'mloukhia', fr: 'gombos', ar: 'بامية' },
  corn: { dz: 'dra', fr: 'maïs', ar: 'ذرة' },
  mushroom: { dz: 'champignon', fr: 'champignons', ar: 'فطر' },
  sweet_potato: { dz: 'btata 7lowa', fr: 'patate douce', ar: 'بطاطا حلوة' },
  avocado: { dz: 'lavoka', fr: 'avocat', ar: 'أفوكادو' },
  olives: { dz: 'zitoun', fr: 'olives', ar: 'زيتون' },

  // Herbs
  parsley: { dz: 'm3dnous', fr: 'persil', ar: 'بقدونس' },
  coriander: { dz: '9esbour', fr: 'coriandre', ar: 'كزبرة' },
  celery: { dz: 'krafes', fr: 'céleri', ar: 'كرفس' },
  mint: { dz: 'na3na3', fr: 'menthe', ar: 'نعناع' },
  thyme: { dz: 'z3ter', fr: 'thym', ar: 'زعتر' },
  basil: { dz: '7ba9', fr: 'basilic', ar: 'ريحان' },
  bay_leaf: { dz: 'wer9et sidna moussa', fr: 'laurier', ar: 'ورق الغار' },

  // Fruit
  lemon: { dz: '7amed', fr: 'citron', ar: 'ليمون' },
  preserved_lemon: { dz: '7amed mseyyer', fr: 'citron confit', ar: 'ليمون مخلل' },
  orange: { dz: 'limoun', fr: 'oranges', ar: 'برتقال' },
  mandarin: { dz: 'mandarin', fr: 'mandarines', ar: 'يوسفي' },
  apple: { dz: 'teffa7', fr: 'pommes', ar: 'تفاح' },
  banana: { dz: 'banan', fr: 'bananes', ar: 'موز' },
  pear: { dz: 'bou3wid', fr: 'poires', ar: 'إجاص' },
  grapes: { dz: '3neb', fr: 'raisin', ar: 'عنب' },
  strawberry: { dz: 'frez', fr: 'fraises', ar: 'فراولة' },
  pomegranate: { dz: 'remman', fr: 'grenade', ar: 'رمان' },
  peach: { dz: 'khoukh', fr: 'pêches', ar: 'خوخ' },
  apricot: { dz: 'mechmach', fr: 'abricots', ar: 'مشمش' },
  plum: { dz: 'ber9ou9', fr: 'prunes', ar: 'برقوق' },
  prunes: { dz: 'ber9ou9 yabes', fr: 'pruneaux', ar: 'برقوق مجفف' },
  melon: { dz: 'betti7', fr: 'melon', ar: 'شمام' },
  watermelon: { dz: 'della7', fr: 'pastèque', ar: 'بطيخ أحمر' },
  figs: { dz: 'kermous', fr: 'figues', ar: 'تين' },
  dates: { dz: 'tmer', fr: 'dattes', ar: 'تمر' },
  raisins: { dz: 'zbib', fr: 'raisins secs', ar: 'زبيب' },
  quince: { dz: 'sferjel', fr: 'coings', ar: 'سفرجل' },
  kiwi: { dz: 'kiwi', fr: 'kiwi', ar: 'كيوي' },
  mango: { dz: 'manga', fr: 'mangue', ar: 'مانجو' },
  pineapple: { dz: 'ananas', fr: 'ananas', ar: 'أناناس' },

  // Eggs, meat and fish
  egg: { dz: 'bayd', fr: 'œufs', ar: 'بيض' },
  chicken: { dz: 'djaj', fr: 'poulet', ar: 'دجاج' },
  turkey: { dz: 'bibi', fr: 'dinde', ar: 'ديك رومي' },
  beef: { dz: 'l7em begri', fr: 'viande de bœuf', ar: 'لحم بقري' },
  lamb: { dz: 'l7em ghenmi', fr: 'agneau', ar: 'لحم غنم' },
  minced_meat: { dz: 'kefta', fr: 'viande hachée', ar: 'لحم مفروم' },
  sausage: { dz: 'sosis', fr: 'saucisses', ar: 'نقانق' },
  cold_cuts: { dz: 'kachir', fr: 'mortadelle', ar: 'مرتديلا' },
  khlii: { dz: 'khli3', fr: 'khlii', ar: 'خليع' },
  liver: { dz: 'kebda', fr: 'foie', ar: 'كبد' },
  fish: { dz: '7out', fr: 'poisson', ar: 'سمك' },
  sardines: { dz: 'serdin', fr: 'sardines', ar: 'سردين' },
  tuna: { dz: 'ton', fr: 'thon', ar: 'تونة' },
  anchovies: { dz: 'chton', fr: 'anchois', ar: 'أنشوجة' },
  shrimp: { dz: 'crevette', fr: 'crevettes', ar: 'روبيان' },
  squid: { dz: 'calamar', fr: 'calamars', ar: 'حبار' },

  // Milk and cheese
  milk: { dz: '7lib', fr: 'lait', ar: 'حليب' },
  buttermilk: { dz: 'lben', fr: 'lben', ar: 'لبن' },
  yogurt: { dz: 'danon', fr: 'yaourt', ar: 'زبادي' },
  butter: { dz: 'zebda', fr: 'beurre', ar: 'زبدة' },
  smen: { dz: 'smen', fr: 'smen', ar: 'سمن' },
  cheese: { dz: 'formaj', fr: 'fromage', ar: 'جبن' },
  cheese_triangles: { dz: 'formaj mtellet', fr: 'fromage fondu', ar: 'جبن مثلثات' },
  fresh_cheese: { dz: 'jben', fr: 'fromage frais', ar: 'جبن طري' },
  cream: { dz: 'crème fraîche', fr: 'crème fraîche', ar: 'كريمة طرية' },

  // Bread, grains and beans
  bread: { dz: 'khobz', fr: 'pain', ar: 'خبز' },
  toast_bread: { dz: 'khobz toast', fr: 'pain de mie', ar: 'خبز التوست' },
  msemen: { dz: 'msemmen', fr: 'msemen', ar: 'مسمن' },
  couscous: { dz: 'seksou', fr: 'couscous', ar: 'كسكس' },
  rice: { dz: 'rouz', fr: 'riz', ar: 'أرز' },
  pasta: { dz: 'ma9aroni', fr: 'pâtes', ar: 'معكرونة' },
  vermicelli: { dz: 'ch3riya', fr: 'vermicelles', ar: 'شعرية' },
  flour: { dz: 't7in', fr: 'farine', ar: 'دقيق' },
  semolina: { dz: 'smida', fr: 'semoule', ar: 'سميد' },
  oats: { dz: 'khortal', fr: "flocons d'avoine", ar: 'شوفان' },
  yeast: { dz: 'khmira', fr: 'levure', ar: 'خميرة' },
  lentils: { dz: '3des', fr: 'lentilles', ar: 'عدس' },
  chickpeas: { dz: '7emmes', fr: 'pois chiches', ar: 'حمص' },
  white_beans: { dz: 'loubia', fr: 'haricots blancs', ar: 'فاصوليا بيضاء' },

  // Jars, oils and sweet things
  tomato_paste: { dz: 'maticha d l-7ok', fr: 'concentré de tomate', ar: 'معجون الطماطم' },
  harissa: { dz: 'hrissa', fr: 'harissa', ar: 'هريسة' },
  ketchup: { dz: 'ketchup', fr: 'ketchup', ar: 'كاتشب' },
  mayonnaise: { dz: 'mayonez', fr: 'mayonnaise', ar: 'مايونيز' },
  mustard: { dz: 'moutard', fr: 'moutarde', ar: 'خردل' },
  olive_oil: { dz: 'zit l-3oud', fr: "huile d'olive", ar: 'زيت الزيتون' },
  oil: { dz: 'zit', fr: 'huile', ar: 'زيت' },
  vinegar: { dz: 'khell', fr: 'vinaigre', ar: 'خل' },
  honey: { dz: '3sel', fr: 'miel', ar: 'عسل' },
  jam: { dz: 'konfitir', fr: 'confiture', ar: 'مربى' },
  chocolate: { dz: 'choklat', fr: 'chocolat', ar: 'شوكولاتة' },
  sugar: { dz: 'sokkar', fr: 'sucre', ar: 'سكر' },
  almonds: { dz: 'louz', fr: 'amandes', ar: 'لوز' },
  walnuts: { dz: 'gerga3', fr: 'noix', ar: 'جوز' },
  peanuts: { dz: 'kawkaw', fr: 'cacahuètes', ar: 'فول سوداني' },
  sesame: { dz: 'jenjlan', fr: 'sésame', ar: 'سمسم' },

  // Spices
  salt: { dz: 'mel7a', fr: 'sel', ar: 'ملح' },
  black_pepper: { dz: 'ibzar', fr: 'poivre', ar: 'فلفل أسود' },
  cumin: { dz: 'kamoun', fr: 'cumin', ar: 'كمون' },
  paprika: { dz: 'ta7mira', fr: 'paprika', ar: 'بابريكا' },
  turmeric: { dz: 'kherkoum', fr: 'curcuma', ar: 'كركم' },
  ginger: { dz: 'skinjbir', fr: 'gingembre', ar: 'زنجبيل' },
  cinnamon: { dz: '9erfa', fr: 'cannelle', ar: 'قرفة' },
  saffron: { dz: 'z3efran', fr: 'safran', ar: 'زعفران' },
  ras_el_hanout: { dz: 'ras l-7anout', fr: 'ras el hanout', ar: 'رأس الحانوت' },
};

// "Tomates" and "tomate" are the same word.
const simple = (word) => String(word).trim().toLowerCase().replace(/[_\s]+/g, ' ').replace(/(?<=..)[sx]$/, '');

// Every word that we know -> its English name. { maticha: 'tomato', tomate: 'tomato', ... }
const IDS = new Map();
for (const [id, names] of Object.entries(FOODS)) {
  for (const word of [id, ...Object.values(names)]) {
    if (!IDS.has(simple(word))) IDS.set(simple(word), id);
  }
}

// findFood('maticha') -> 'tomato'. Returns undefined when we do not know the word.
export const findFood = (word) => IDS.get(simple(word));

// translate('maticha', 'fr') -> 'tomates'. A word that we do not know stays the same.
export const translate = (word, lang) => FOODS[findFood(word)]?.[lang] ?? word;
