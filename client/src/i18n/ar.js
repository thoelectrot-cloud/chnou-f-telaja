export default {
  htmlLang: 'ar',
  dir: 'rtl',
  comma: '، ',

  logo: 'ثلاجة',
  title: ['شنو ف', 'الثلاجة', '؟'],
  subtitle: 'اكتب ما لديك في البيت، ونقترح عليك وصفتين سهلتين وسريعتين.',

  inputLabel: 'ماذا لديك؟',
  placeholder: 'بيض، طماطم، خبز، بصل...',
  timeQuestion: 'كم من الوقت؟',
  mealQuestion: 'أي وجبة؟',
  minutes: (n) => (n >= 3 && n <= 10 ? `${n} دقائق` : `${n} دقيقة`),
  meals: { ftor: 'فطور', ghda: 'غداء', '3cha': 'عشاء' },
  submit: 'أعطني الوصفة!',
  surprise: 'فاجئني',
  surpriseList: ['بيض', 'طماطم', 'خبز', 'بصل', 'بطاطس', 'دجاج', 'تونة', 'جبن', 'جزر', 'فلفل', 'عدس', 'أرز', 'كوسة', 'زيتون'],

  emptyTitle: ['الثلاجة', 'فارغة!'],
  emptyText: 'لم تكتب شيئًا بعد. أضف مكونًا واحدًا على الأقل، مثل البيض أو الطماطم.',
  quickAdd: { egg: 'بيض', tomato: 'طماطم', bread: 'خبز' },
  errors: {
    empty: 'اكتب مكونًا واحدًا على الأقل',
    notFood: 'لم أجد أي طعام هنا. اكتب شيئًا يؤكل',
    server: 'حدث خطأ ما. حاول مرة أخرى',
  },

  loadingTitle: 'نبحث في الثلاجة...',
  loadingText: 'لحظة من فضلك، الوصفة قادمة.',
  cancel: 'إلغاء',

  resultsTitle: 'إليك وصفتان!',
  editIngredients: 'تغيير المكونات',
  ingredients: 'المكونات',
  steps: 'الطريقة',
  copy: 'نسخ الوصفة',
  copied: 'تم النسخ',
  copyFailed: 'تعذّر النسخ',
};
