// ============================================================================
// OUR WORD LIST: every food in Darija, French and Arabic
//
// This file has 2 parts:
//   1. FOODS: the list. The whole project uses it.
//   2. The functions that understand what people write or say,
//      because Darija has no fixed spelling: "krafes", "krafess", "l-krafs".
//
// The AI only answers with the name on the left ("egg"). We choose the word on the screen.
//   dz, fr, ar: the word that we show
//   da:   how we say it in Darija, in Arabic letters (this is what the mic hears)
//   also: other words or spellings that people use. We understand them, but we never show them.
// A word is wrong or missing? Change it here, nowhere else.
// ============================================================================
export const FOODS = {
  // Vegetables
  tomato: { dz: 'maticha', fr: 'tomates', ar: 'طماطم', da: 'ماطيشة', also: ['tomatich', 'tomaticha', 'tomate', 'matecha'] },
  onion: { dz: 'basla', fr: 'oignons', ar: 'بصل', da: 'بصلة', also: ['echalote', 'bsla', 'besla'] },
  potato: { dz: 'btata', fr: 'pommes de terre', ar: 'بطاطس', da: 'بطاطا', also: ['patate', 'frites'] },
  carrot: { dz: 'khizzou', fr: 'carottes', ar: 'جزر', da: 'خيزو', also: ['jazar', 'khizo'] },
  garlic: { dz: 'touma', fr: 'ail', ar: 'ثوم', da: 'تومة', also: ['toum', 'tomma'] },
  green_pepper: { dz: 'felfla khedra', fr: 'poivron vert', ar: 'فلفل أخضر', da: 'فلفلة خضرا', also: ['felfla', 'poivron', 'felfel'] },
  red_pepper: { dz: 'felfla 7emra', fr: 'poivron rouge', ar: 'فلفل أحمر', da: 'فلفلة حمرا' },
  yellow_pepper: { dz: 'felfla sefra', fr: 'poivron jaune', ar: 'فلفل أصفر', da: 'فلفلة صفرا' },
  hot_pepper: { dz: 'felfla 7arra', fr: 'piment', ar: 'فلفل حار', da: 'فلفلة حارة', also: ['soudaniya', 'piment fort'] },
  zucchini: { dz: '9er3a khedra', fr: 'courgettes', ar: 'كوسة', da: 'قرعة خضرا', also: ['9er3a', 'gar3a', 'courgette', 'slaoui'] },
  pumpkin: { dz: '9er3a 7emra', fr: 'potiron', ar: 'يقطين', da: 'قرعة حمرا', also: ['citrouille'] },
  eggplant: { dz: 'denjal', fr: 'aubergines', ar: 'باذنجان', da: 'دنجال', also: ['btenjal', 'bdenjan', 'denjan'] },
  cucumber: { dz: 'khyar', fr: 'concombre', ar: 'خيار', da: 'خيار' },
  lettuce: { dz: 'khess', fr: 'laitue', ar: 'خس', da: 'خس', also: ['khass', 'salade verte', 'chlada khedra'] },
  cabbage: { dz: 'mkewwer', fr: 'chou', ar: 'ملفوف', da: 'مكور', also: ['krom', 'kronb'] },
  cauliflower: { dz: 'chifleur', fr: 'chou-fleur', ar: 'قرنبيط', da: 'شيفلور', also: ['choufleur'] },
  broccoli: { dz: 'brokoli', fr: 'brocoli', ar: 'بروكلي', da: 'بروكلي' },
  turnip: { dz: 'left', fr: 'navets', ar: 'لفت', da: 'لفت' },
  beetroot: { dz: 'barba', fr: 'betterave', ar: 'شمندر', da: 'باربة', also: ['bettrave'] },
  radish: { dz: 'fjel', fr: 'radis', ar: 'فجل', da: 'فجل' },
  peas: { dz: 'jelbana', fr: 'petits pois', ar: 'بازلاء', da: 'جلبانة', also: ['petit pois'] },
  green_beans: { dz: 'loubia khedra', fr: 'haricots verts', ar: 'فاصوليا خضراء', da: 'لوبيا خضرا', also: ['haricot vert'] },
  fava_beans: { dz: 'foul', fr: 'fèves', ar: 'فول', da: 'فول' },
  artichoke: { dz: '9o9', fr: 'artichauts', ar: 'خرشوف', da: 'قوق', also: ['9ou9'] },
  fennel: { dz: 'besbas', fr: 'fenouil', ar: 'شمر', da: 'بسباس', also: ['nafe3'] },
  spinach: { dz: 'sabanikh', fr: 'épinards', ar: 'سبانخ', da: 'سبانخ', also: ['sbanekh'] },
  chard: { dz: 'selq', fr: 'blettes', ar: 'سلق', da: 'سلق' },
  leek: { dz: 'porro', fr: 'poireaux', ar: 'كراث', da: 'بورو', also: ['poireau'] },
  green_onion: { dz: 'basla khedra', fr: 'oignons verts', ar: 'بصل أخضر', da: 'بصلة خضرا', also: ['oignon vert'] },
  truffle: { dz: 'terfas', fr: 'truffes', ar: 'ترفاس', da: 'ترفاس' },
  asparagus: { dz: 'asperges', fr: 'asperges', ar: 'هليون', da: 'هليون' },
  okra: { dz: 'mloukhia', fr: 'gombos', ar: 'بامية', da: 'ملوخية', also: ['gombo'] },
  corn: { dz: 'dra', fr: 'maïs', ar: 'ذرة', da: 'درة', also: ['mais'] },
  mushroom: { dz: 'champignon', fr: 'champignons', ar: 'فطر', da: 'فكيع', also: ['fegga3', 'chompinion'] },
  sweet_potato: { dz: 'btata 7lowa', fr: 'patate douce', ar: 'بطاطا حلوة', da: 'بطاطا حلوة' },
  avocado: { dz: 'lavoka', fr: 'avocat', ar: 'أفوكادو', da: 'لافوكا', also: ['avoka'] },
  olives: { dz: 'zitoun', fr: 'olives', ar: 'زيتون', da: 'زيتون' },

  // Herbs
  parsley: { dz: 'm3dnous', fr: 'persil', ar: 'بقدونس', da: 'معدنوس' },
  coriander: { dz: '9esbour', fr: 'coriandre', ar: 'كزبرة', da: 'قزبور', also: ['9ezbor', 'kosbor'] },
  celery: { dz: 'krafes', fr: 'céleri', ar: 'كرفس', da: 'كرافس', also: ['krafs', 'krafess', 'krafss'] },
  mint: { dz: 'na3na3', fr: 'menthe', ar: 'نعناع', da: 'نعناع', also: ['liqama'] },
  thyme: { dz: 'z3ter', fr: 'thym', ar: 'زعتر', da: 'زعتر' },
  basil: { dz: '7ba9', fr: 'basilic', ar: 'ريحان', da: 'حبق' },
  bay_leaf: { dz: 'wer9et sidna moussa', fr: 'laurier', ar: 'ورق الغار', da: 'ورقة سيدنا موسى', also: ['wer9a sidna mousa', 'warqat sidna moussa'] },

  // Fruit
  lemon: { dz: '7amed', fr: 'citron', ar: 'ليمون', da: 'حامض', also: ['citrons', 'l7amed'] },
  preserved_lemon: { dz: '7amed mseyyer', fr: 'citron confit', ar: 'ليمون مخلل', da: 'حامض مصير', also: ['7amed mre99ed'] },
  orange: { dz: 'limoun', fr: 'oranges', ar: 'برتقال', da: 'ليمون', also: ['lchin', 'letchin', 'bortokal', 'limouna'] },
  mandarin: { dz: 'mandarin', fr: 'mandarines', ar: 'يوسفي', da: 'مندرين', also: ['clementine'] },
  apple: { dz: 'teffa7', fr: 'pommes', ar: 'تفاح', da: 'تفاح', also: ['teffa7a'] },
  banana: { dz: 'banan', fr: 'bananes', ar: 'موز', da: 'بنان', also: ['banane'] },
  pear: { dz: 'bou3wid', fr: 'poires', ar: 'إجاص', da: 'بوعويد', also: ['lengass', 'ngass', 'poire'] },
  grapes: { dz: '3neb', fr: 'raisin', ar: 'عنب', da: 'عنب', also: ['raisins frais'] },
  strawberry: { dz: 'frez', fr: 'fraises', ar: 'فراولة', da: 'فريز', also: ['fraise', 'toute'] },
  pomegranate: { dz: 'remman', fr: 'grenade', ar: 'رمان', da: 'رمان' },
  peach: { dz: 'khoukh', fr: 'pêches', ar: 'خوخ', da: 'خوخ' },
  apricot: { dz: 'mechmach', fr: 'abricots', ar: 'مشمش', da: 'مشماش' },
  plum: { dz: 'ber9ou9', fr: 'prunes', ar: 'برقوق', da: 'برقوق', also: ['prune'] },
  prunes: { dz: 'ber9ou9 yabes', fr: 'pruneaux', ar: 'برقوق مجفف', da: 'برقوق يابس', also: ['pruneau'] },
  melon: { dz: 'betti7', fr: 'melon', ar: 'شمام', da: 'بطيخ', also: ['btikh', 'bettikh', 'sweehla'] },
  watermelon: { dz: 'della7', fr: 'pastèque', ar: 'بطيخ أحمر', da: 'دلاح', also: ['delli7'] },
  figs: { dz: 'kermous', fr: 'figues', ar: 'تين', da: 'كرموس', also: ['tin', 'chri7a'] },
  dates: { dz: 'tmer', fr: 'dattes', ar: 'تمر', da: 'تمر' },
  raisins: { dz: 'zbib', fr: 'raisins secs', ar: 'زبيب', da: 'زبيب' },
  quince: { dz: 'sferjel', fr: 'coings', ar: 'سفرجل', da: 'سفرجل' },
  kiwi: { dz: 'kiwi', fr: 'kiwi', ar: 'كيوي', da: 'كيوي' },
  mango: { dz: 'manga', fr: 'mangue', ar: 'مانجو', da: 'مانگا' },
  pineapple: { dz: 'ananas', fr: 'ananas', ar: 'أناناس', da: 'أناناس' },

  // Eggs, meat and fish
  egg: { dz: 'bayd', fr: 'œufs', ar: 'بيض', da: 'بيض', also: ['beyd', 'bid', 'bida', 'oeuf', 'oeufs'] },
  chicken: { dz: 'djaj', fr: 'poulet', ar: 'دجاج', da: 'دجاج', also: ['djej', 'jaj', 'blanc de poulet', 'cuisse de poulet', 'djaja', 'dajaj', 'escalope'] },
  turkey: { dz: 'bibi', fr: 'dinde', ar: 'ديك رومي', da: 'بيبي' },
  beef: { dz: 'l7em begri', fr: 'viande de bœuf', ar: 'لحم بقري', da: 'لحم بكري', also: ['begri', 'l7em l3ejl', 'steak', 'l7em', 'viande', 'boeuf'] },
  lamb: { dz: 'l7em ghenmi', fr: 'agneau', ar: 'لحم غنم', da: 'لحم غنمي', also: ['ghenmi', 'l7em l7awli', '7awli'] },
  minced_meat: { dz: 'kefta', fr: 'viande hachée', ar: 'لحم مفروم', da: 'كفتة', also: ['l7em mfroum', 'mfroum', 'viande hachee', 'kofta'] },
  sausage: { dz: 'sosis', fr: 'saucisses', ar: 'نقانق', da: 'صوصيص', also: ['merguez', 'so9isse'] },
  cold_cuts: { dz: 'kachir', fr: 'mortadelle', ar: 'مرتديلا', da: 'كاشير', also: ['charcuterie', 'jambon'] },
  khlii: { dz: 'khli3', fr: 'khlii', ar: 'خليع', da: 'خليع', also: ['gueddid', '9eddid'] },
  liver: { dz: 'kebda', fr: 'foie', ar: 'كبد', da: 'كبدة' },
  fish: { dz: '7out', fr: 'poisson', ar: 'سمك', da: 'حوت', also: ['dorade', 'sole', 'maquereau', 'loup de mer', 'poissons', 'merlan'] },
  salmon: { dz: 'saumon', fr: 'saumon', ar: 'سلمون', da: 'سومون', also: ['somon', 'salmon'] },
  sardines: { dz: 'serdin', fr: 'sardines', ar: 'سردين', da: 'سردين', also: ['sardine'] },
  tuna: { dz: 'ton', fr: 'thon', ar: 'تونة', da: 'طون', also: ['thon en boite'] },
  anchovies: { dz: 'chton', fr: 'anchois', ar: 'أنشوجة', da: 'شطون' },
  shrimp: { dz: 'crevette', fr: 'crevettes', ar: 'روبيان', da: 'كروفيت', also: ['9imroun', 'crevet'] },
  squid: { dz: 'calamar', fr: 'calamars', ar: 'حبار', da: 'كلمار', also: ['calmar'] },

  // Milk and cheese
  milk: { dz: '7lib', fr: 'lait', ar: 'حليب', da: 'حليب' },
  buttermilk: { dz: 'lben', fr: 'lben', ar: 'لبن', da: 'لبن' },
  yogurt: { dz: 'danon', fr: 'yaourt', ar: 'زبادي', da: 'دانون', also: ['yawort', 'yaghourt', 'danone', 'raib', 'rayeb'] },
  butter: { dz: 'zebda', fr: 'beurre', ar: 'زبدة', da: 'زبدة' },
  smen: { dz: 'smen', fr: 'smen', ar: 'سمن', da: 'سمن' },
  cheese: { dz: 'formaj', fr: 'fromage', ar: 'جبن', da: 'فرماج', also: ['fromage rouge', 'formaj 7mer', 'frmaj', 'emmental', 'mozzarella', 'gouda'] },
  cheese_triangles: { dz: 'formaj mtellet', fr: 'fromage fondu', ar: 'جبن مثلثات', da: 'فرماج مثلث', also: ['la vache qui rit', 'kiri'] },
  fresh_cheese: { dz: 'jben', fr: 'fromage frais', ar: 'جبن طري', da: 'جبن', also: ['fromage blanc', 'jben beldi'] },
  cream: { dz: 'crème fraîche', fr: 'crème fraîche', ar: 'كريمة طرية', da: 'كريم فريش', also: ['krim', 'creme fraiche', 'crema'] },

  // Bread, grains and beans
  bread: { dz: 'khobz', fr: 'pain', ar: 'خبز', da: 'خبز', also: ['khobza', 'baguette', 'komir', 'batbout'] },
  toast_bread: { dz: 'khobz toast', fr: 'pain de mie', ar: 'خبز التوست', da: 'خبز طوسط', also: ['toast'] },
  msemen: { dz: 'msemmen', fr: 'msemen', ar: 'مسمن', da: 'مسمن' },
  baghrir: { dz: 'baghrir', fr: 'baghrir', ar: 'بغرير', da: 'بغرير' },
  harcha: { dz: '7archa', fr: 'harcha', ar: 'حرشة', da: 'حرشة' },
  warka: { dz: 'wer9a d l-bestila', fr: 'feuilles de brick', ar: 'ورقة البسطيلة', da: 'ورقة ديال البسطيلة', also: ['wer9a', 'warka', 'brick', 'feuille de brick', 'wer9a d lbastila'] },
  couscous: { dz: 'seksou', fr: 'couscous', ar: 'كسكس', da: 'سكسو', also: ['koskos'] },
  rice: { dz: 'rouz', fr: 'riz', ar: 'أرز', da: 'روز', also: ['roz', 'rouza'] },
  pasta: { dz: 'ma9aroni', fr: 'pâtes', ar: 'معكرونة', da: 'مقرونية', also: ['spaghetti', 'makaroni', 'pate', 'nouilles'] },
  vermicelli: { dz: 'ch3riya', fr: 'vermicelles', ar: 'شعرية', da: 'شعرية' },
  flour: { dz: 't7in', fr: 'farine', ar: 'دقيق', da: 'طحين', also: ['farina', 'forss', 'd9i9'] },
  semolina: { dz: 'smida', fr: 'semoule', ar: 'سميد', da: 'سميدة' },
  oats: { dz: 'khortal', fr: "flocons d'avoine", ar: 'شوفان', da: 'خرطال' },
  yeast: { dz: 'khmira', fr: 'levure', ar: 'خميرة', da: 'خميرة', also: ['khmira beldiya'] },
  lentils: { dz: '3des', fr: 'lentilles', ar: 'عدس', da: 'عدس', also: ['lentille'] },
  chickpeas: { dz: '7emmes', fr: 'pois chiches', ar: 'حمص', da: 'حمص', also: ['7ommos', 'homs', '7oms'] },
  white_beans: { dz: 'loubia', fr: 'haricots blancs', ar: 'فاصوليا بيضاء', da: 'لوبيا', also: ['haricot', 'haricots'] },

  // Jars, oils and sweet things
  tomato_paste: { dz: 'maticha d l-7ok', fr: 'concentré de tomate', ar: 'معجون الطماطم', da: 'ماطيشة ديال الحك', also: ['sauce tomate', 'maticha 7ok', 'tomate concentree'] },
  harissa: { dz: 'hrissa', fr: 'harissa', ar: 'هريسة', da: 'هريسة' },
  ketchup: { dz: 'ketchup', fr: 'ketchup', ar: 'كاتشب', da: 'كيتشوب' },
  mayonnaise: { dz: 'mayonez', fr: 'mayonnaise', ar: 'مايونيز', da: 'مايونيز', also: ['mayo'] },
  mustard: { dz: 'moutard', fr: 'moutarde', ar: 'خردل', da: 'موطارد' },
  olive_oil: { dz: 'zit l-3oud', fr: "huile d'olive", ar: 'زيت الزيتون', da: 'زيت العود', also: ['zit zitoun', 'zit 3oud', 'zit beldiya'] },
  oil: { dz: 'zit', fr: 'huile', ar: 'زيت', da: 'زيت', also: ['zit romiya', 'huile de table'] },
  vinegar: { dz: 'khell', fr: 'vinaigre', ar: 'خل', da: 'خل' },
  honey: { dz: '3sel', fr: 'miel', ar: 'عسل', da: 'عسل' },
  jam: { dz: 'konfitir', fr: 'confiture', ar: 'مربى', da: 'كونفيتير' },
  chocolate: { dz: 'choklat', fr: 'chocolat', ar: 'شوكولاتة', da: 'شكلاط', also: ['chocolat', 'nutella'] },
  sugar: { dz: 'sokkar', fr: 'sucre', ar: 'سكر', da: 'سكار', also: ['skar', 'sanida'] },
  almonds: { dz: 'louz', fr: 'amandes', ar: 'لوز', da: 'لوز' },
  walnuts: { dz: 'gerga3', fr: 'noix', ar: 'جوز', da: 'كركاع', also: ['9er9a3'] },
  peanuts: { dz: 'kawkaw', fr: 'cacahuètes', ar: 'فول سوداني', da: 'كاوكاو' },
  sesame: { dz: 'jenjlan', fr: 'sésame', ar: 'سمسم', da: 'جنجلان', also: ['zenjlan'] },

  // Spices
  salt: { dz: 'mel7a', fr: 'sel', ar: 'ملح', da: 'ملحة', also: ['mle7', 'mel7', 'lme7'] },
  black_pepper: { dz: 'ibzar', fr: 'poivre', ar: 'فلفل أسود', da: 'إبزار', also: ['bzar', 'lebzar'] },
  cumin: { dz: 'kamoun', fr: 'cumin', ar: 'كمون', da: 'كامون' },
  paprika: { dz: 'ta7mira', fr: 'paprika', ar: 'بابريكا', da: 'تحميرة' },
  turmeric: { dz: 'kherkoum', fr: 'curcuma', ar: 'كركم', da: 'خرقوم' },
  ginger: { dz: 'skinjbir', fr: 'gingembre', ar: 'زنجبيل', da: 'سكينجبير', also: ['skenjbir'] },
  cinnamon: { dz: '9erfa', fr: 'cannelle', ar: 'قرفة', da: 'قرفة' },
  saffron: { dz: 'z3efran', fr: 'safran', ar: 'زعفران', da: 'زعفران' },
  ras_el_hanout: { dz: 'ras l-7anout', fr: 'ras el hanout', ar: 'رأس الحانوت', da: 'راس الحانوت' },
};

// ---------- Understanding what people write ----------
// Darija has no fixed spelling: krafes, krafess and l-krafs are the same food.

// Writes a word in one simple way, so different spellings look the same.
function simple(word) {
  let text = String(word).toLowerCase().trim().replace(/_/g, ' ');

  if (/[\u0600-\u06ff]/.test(text)) {
    return text
      .replace(/[\u064b-\u0652\u0640]/g, '') // small vowel signs
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[گڭ]/g, 'ك').replace(/ط/g, 'ت')
      .replace(/(^| )(و?ال|لل)(?=..)/g, '$1'); // the article
  }
  return text
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // é -> e
    .replace(/œ/g, 'oe')
    .replace(/^(l|d|t|s|r|n|z|ch|el|al|les?|la|du|des?)[-' ]+/, '') // the article
    .replace(/5/g, 'kh').replace(/sh/g, 'ch').replace(/dj/g, 'j').replace(/c(?!h)/g, 'k')
    .replace(/7/g, 'h').replace(/3/g, 'a').replace(/[9q]/g, 'k')
    .replace(/ou|w|u/g, 'o').replace(/y/g, 'i')
    .replace(/(.)\1+/g, '$1') // krafess -> krafes
    .replace(/(?<=...)[sx]$/, ''); // tomates -> tomate
}

// Every word that we know -> its English name. Our own words go in first, so they win.
const IDS = new Map();
const learn = (word, id) => word && !IDS.has(simple(word)) && IDS.set(simple(word), id);
for (const field of ['dz', 'fr', 'ar', 'da']) {
  for (const [id, food] of Object.entries(FOODS)) learn(food[field], id);
}
for (const [id, food] of Object.entries(FOODS)) [id, ...(food.also ?? [])].forEach((word) => learn(word, id));

// What the mic hears is Darija, and there "ليمون" is an orange. In Arabic it is a lemon.
const SPOKEN = new Map(Object.entries(FOODS).map(([id, food]) => [simple(food.da), id]));

// Vowels change from person to person in Darija: beyd or bayd, khass or khess, rmman or remman.
// So we also compare the words without them: "khass" and "khess" are both "khs".
// 3 is a real letter, so it stays. Fewer than 3 letters left is too risky: louz, lez, laz...
const bones = (word) => simple(String(word).replace(/3/g, '§')).replace(/[aeio]/g, '');
const BONES = []; // [the word without vowels, how long it was, its food]
for (const [id, food] of Object.entries(FOODS)) {
  for (const word of [food.dz, ...(food.also ?? [])]) {
    if (bones(word).length >= 3) BONES.push([bones(word), simple(word).length, id]);
  }
}
function sameBones(word) {
  const found = new Set();
  for (const text of [simple(word), simple(word).replace(/^l/, '')]) { // with or without the article
    const key = bones(word).slice(text.length < simple(word).length ? 1 : 0);
    for (const [known, length, id] of BONES) {
      if (known === key && Math.abs(length - text.length) <= 1) found.add(id); // saumon is not smen
    }
    if (found.size) break;
  }
  return found.size === 1 ? [...found][0] : undefined; // 2 foods look the same: we do not guess
}

// How many letters must change to go from one word to the other?
function distance(a, b) {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

// findFood('krafess') -> 'celery'. Returns undefined when we do not know the word.
// It tries in this order: the exact word, the word without its article, the word without its vowels,
// then a nearby spelling.
// spoken: the word comes from the mic.
export function findFood(word, spoken = false) {
  const text = simple(word);
  if (spoken && SPOKEN.has(text)) return SPOKEN.get(text);
  if (IDS.has(text)) return IDS.get(text);
  // The article is often stuck to the word: l3des, lbdenjal, لحليب
  const short = /^[lل]./.test(text) ? text.slice(1) : '';
  const found = IDS.get(short) ?? sameBones(word) ?? closest(text) ?? closest(short);
  // A number stuck to the word: 3bayd, 2maticha
  const noNumber = String(word).trim().replace(/^\d+/, '');
  return found ?? (noNumber && noNumber !== String(word).trim() ? IDS.get(simple(noNumber)) : undefined);
}

// The user made a small mistake: find the food with the nearest spelling.
function closest(text) {
  if (text.length < 5) return undefined; // short words are too risky: louz and rouz

  // One wrong letter is fine, two in a long word. If two foods are equally close, we do not guess.
  let best = text.length < 8 ? 1 : 2;
  let found = new Set();
  for (const [known, id] of IDS) {
    if (known.length < 4 || known[0] !== text[0]) continue; // terfas is not 9erfa
    const steps = distance(text, known);
    if (steps < best) found = new Set();
    if (steps <= best) {
      best = steps;
      found.add(id);
    }
  }
  return found.size === 1 ? [...found][0] : undefined;
}

// The quantity in front of a food: "2 ", "1/2 ", "200g ", "3 kg d "
// Only a number with a space after it. In Darija 3, 7 and 9 are letters: 7lib, 3des, 9er3a.
const QUANTITY = /^(?:(?:\d+(?:[.,/]\d+)?|[½¼¾])\s*(?:(?:kg|g|gr|ml|cl|l|kilo|litre)s?\b)?\s+(?:(?:d|dyal|de)\s+)?)+/i;

// Cuts "2 krafess, 7lib w khobz" into words: ['krafess', '7lib', 'khobz']
export const splitFoods = (text) => text
  .split(/[,،.\n;+]|\s(?:w|et|ou|و)\s/i)
  .map((word) => word.trim().replace(QUANTITY, '').trim())
  .filter(Boolean);

// Finds the foods in a sentence: "عندي الكرافس و ماطيشة" -> ['celery', 'tomato']
export function findFoodsIn(sentence, spoken = false) {
  const words = sentence.replace(/[،,.!?؟:;]/g, ' ').split(/\s+/).filter(Boolean);
  const found = new Set();
  for (let i = 0; i < words.length;) {
    // The longest name first: "felfla khedra" before "felfla"
    let size = Math.min(4, words.length - i);
    let id;
    for (; size > 0; size--) {
      const part = words.slice(i, i + size).join(' ');
      id = findFood(part, spoken) ?? (part.startsWith('و') ? findFood(part.slice(1), spoken) : undefined);
      if (id) break;
    }
    if (id) found.add(id);
    i += id ? size : 1;
  }
  return [...found];
}

// translate('maticha', 'fr') -> 'tomates'. A word that we do not know stays the same.
export const translate = (word, lang) => FOODS[findFood(word)]?.[lang] ?? word;
