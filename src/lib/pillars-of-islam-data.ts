// Authentic Islamic Jurisprudence (Fiqh & Aqeedah) Data for the Five Pillars of Islam
// بيانات أحكام أركان الإسلام الخمسة وفق الكتاب والسنة والموسوعات الشرعية الموثوقة

import type { SupportedLanguage } from '@/lib/i18n';

export interface PillarTrustedLink {
  title: string;
  sourceName: string;
  description: string;
  url: string;
}

export interface PillarRulingSection {
  title: string;
  icon: string;
  items: string[];
}

export interface IslamPillar {
  id: 'shahadah' | 'salah' | 'zakah' | 'sawm' | 'hajj';
  numberLabel: string;
  title: string;
  fullTitle: string;
  icon: string;
  summary: string;
  evidenceTitle: string;
  evidenceText: string;
  evidenceSource: string;
  sections: PillarRulingSection[];
  trustedLinks: PillarTrustedLink[];
}

export const PILLARS_HADITH = {
  text: '«بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالحَجِّ، وَصَوْمِ رَمَضَانَ»',
  source: 'عن عبد الله بن عمر رضي الله عنهما — متفق عليه (رواه البخاري ومسلم)',
};

export const ISLAM_PILLARS: IslamPillar[] = [
  {
    id: 'shahadah',
    numberLabel: 'الركن الأول',
    title: 'الشهادتان',
    fullTitle: 'شهادة أن لا إله إلا الله وأن محمداً رسول الله ﷺ',
    icon: '☝️',
    summary: 'مفتاح الدخول في الإسلام وأصل الدين وأساس التوحيد الخالص لله واتباع رسوله ﷺ.',
    evidenceTitle: 'الدليل من القرآن الكريم والسنة النبوية',
    evidenceText:
      'قال الله تعالى: ﴿شَهِدَ اللَّهُ أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ﴾ [آل عمران: 18]، وقال سبحانه: ﴿فَاعْلَمْ أَنَّهُ لَا إِلَٰهَ إِلَّا اللَّهُ﴾ [محمد: 19].',
    evidenceSource: 'سورة آل عمران: 18 • سورة محمد: 19',
    sections: [
      {
        title: 'حكم الشهادتين ومكانتهما',
        icon: '📜',
        items: [
          'الشهادتان هما الركن الأول من أركان الإسلام وأعظمها، ولا يصح إسلام العبد ولا يُقبل منه عمل إلا بهما.',
          'هما أصل الملة وأساس التوحيد، ومن نطق بهما عالماً بمعناهما عاملاً بمقتضاهما دخل في الإسلام، وحرم دمه وماله وعرضه.',
        ],
      },
      {
        title: 'معنى شهادة أن لا إله إلا الله وركناها',
        icon: '✨',
        items: [
          'معناها: لا معبود بحق في الأرض ولا في السماء إلا الله وحده لا شريك له.',
          'ركن النفي: «لا إله» — نفي الألوهية والعبادة عن كل ما سوى الله من الأصنام أو المخلوقات.',
          'ركن الإثبات: «إلا الله» — إثبات جميع أنواع العبادة (كالدعاء، والصلاة، والنذر، والذبح، والتوكل) لله وحده لا شريك له.',
        ],
      },
      {
        title: 'شروط «لا إله إلا الله» السبعة المعتبرة',
        icon: '🔑',
        items: [
          '1. العلم بمعناها نفياً وإثباتاً المنافي للجهل.',
          '2. اليقين الجازم بها المنافي للشك والريب.',
          '3. القبول لما تقتضيه بالقلب واللسان المنافي للرد.',
          '4. الانقياد والاستسلام لما دلت عليه المنافي للترك.',
          '5. الصدق من القلب المنافي للنفاق والكذب.',
          '6. الإخلاص لله وحده المنافي للشرك والرياء.',
          '7. المحبة لهذه الكلمة ولأهلها والموالاة فيها المنافية للبغض والكره.',
        ],
      },
      {
        title: 'معنى شهادة أن محمداً رسول الله ﷺ ومقتضاها',
        icon: '🌿',
        items: [
          '1. تصديقه ﷺ في كل ما أخبر به عن الله وعن الغيب الماضي والمستقبل.',
          '2. طاعته ﷺ فيما أمر به من الفرائض والسنن والأخلاق.',
          '3. اجتناب ما نهى عنه وزجر من المحرمات والمناهي.',
          '4. أن لا يُعبد الله إلا بما شرع ﷺ، دون ابتداع أو إحداث في الدين.',
        ],
      },
      {
        title: 'ما يحفظ الشهادتين وينقضهما',
        icon: '🛡️',
        items: [
          'تُحفظ الشهادتان بتحقيق التوحيد الخالص، وإفراد الله بالعبادة، واتباع سنة النبي ﷺ.',
          'وتنتقض الشهادتان بالشرك الأكبر بالله، أو جحد ما عُلم من الدين بالضرورة، أو الاستهزاء بالله أو آياته أو رسوله ﷺ.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'الموسوعة العقدية — أركان التوحيد والشهادتان',
        sourceName: 'الدرر السنية',
        description: 'موسوعة علمية موثقة في العقيدة الإسلامية وشرح أصول الإيمان والتوحيد.',
        url: 'https://dorar.net/aqeeda',
      },
      {
        title: 'أحكام التوحيد والشهادتين',
        sourceName: 'الإسلام سؤال وجواب',
        description: 'فتاوى وأجوبة مؤصلة بالأدلة في معنى لا إله إلا الله وشروطها ومقتضى الشهادتين.',
        url: 'https://islamqa.info/ar/categories/topics/15',
      },
      {
        title: 'أبواب العقيدة الإسلامية وأصول الإيمان',
        sourceName: 'الإسلام سؤال وجواب',
        description: 'موسوعة الفتاوى الشرعية في أصول العقيدة ونواقض الإسلام.',
        url: 'https://islamqa.info/ar/categories/topics/3',
      },
      {
        title: 'فتاوى العقيدة الإسلامية والتوحيد',
        sourceName: 'إسلام ويب',
        description: 'مجموعة شاملة من الفتاوى الشرعية الموثقة حول العقيدة والشهادتين.',
        url: 'https://www.islamweb.net/ar/fatawa/4/%D8%A7%D9%84%D8%B9%D9%82%D9%8A%D8%AF%D8%A9-%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A%D8%A9',
      },
    ],
  },
  {
    id: 'salah',
    numberLabel: 'الركن الثاني',
    title: 'إقامة الصلاة',
    fullTitle: 'الركن الثاني: إقامة الصلوات الخمس المفروضة',
    icon: '🕌',
    summary: 'عمود الإسلام وأعظم أركانه بعد الشهادتين، وأول ما يُحاسب عليه العبد يوم القيامة.',
    evidenceTitle: 'الدليل من القرآن الكريم والسنة النبوية',
    evidenceText:
      'قال الله تعالى: ﴿حَافِظُوا عَلَى الصَّلَوَاتِ وَالصَّلَاةِ الْوُسْطَىٰ وَقُومُوا لِلَّهِ قَانِتِينَ﴾ [البقرة: 238]، وقال تعالى: ﴿إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا﴾ [النساء: 103].',
    evidenceSource: 'سورة البقرة: 238 • سورة النساء: 103',
    sections: [
      {
        title: 'حكم الصلاة ومكانتها في الشريعة',
        icon: '📜',
        items: [
          'الصلاة واجبة وجوباً عينياً على كل مسلم بالغ عاقل، وهي خمس صلوات في اليوم والليلة: الفجر (ركعتان)، والظهر (أربع)، والعصر (أربع)، والمغرب (ثلاث)، والعشاء (أربع).',
          'هي عمود الدين والصلة المباشرة بين العبد وربه، ولا تسقط عن المكلف ما دام عقله حاضراً، فيصليها المريض بحسب استطاعته قائماً أو قاعداً أو على جنب.',
        ],
      },
      {
        title: 'شروط صحة الصلاة (قبل الدخول فيها)',
        icon: '💧',
        items: [
          '1. الإسلام والعقل والتمييز.',
          '2. دخول وقت الصلاة الشرعي (ولا تصح قبله).',
          '3. الطهارة من الحدث الأكبر والأصغر (بالوضوء أو الغسل أو التيمم عند العذر).',
          '4. طهارة البدن والثوب ومكان الصلاة من النجاسات.',
          '5. ستر العورة، واستقبال القبلة (الكعبة المشرفة).',
          '6. النية في القلب لتعيين الصلاة المفروضة أو النافلة.',
        ],
      },
      {
        title: 'أركان الصلاة (التي لا تسقط عمداً ولا سهواً)',
        icon: '🕌',
        items: [
          'القيام في الفرض مع القدرة، وتكبيرة الإحرام («الله أكبر»)، وقراءة الفاتحة في كل ركعة.',
          'الركوع، والاعتدال منه قائماً، والسجود على الأعضاء السبعة، والرفع منه، والجلوس بين السجدتين.',
          'الطمأنينة في جميع الأركان، والترتيب بينها، والتشهد الأخير والجلوس له، والصلاة على النبي ﷺ فيه، والتسليمتان.',
        ],
      },
      {
        title: 'واجبات الصلاة ومبطلاتها',
        icon: '⚖️',
        items: [
          'الواجبات (تُسقط سهواً وتُجبر بسجود السهو): تكبيرات الانتقال، قول «سبحان ربي العظيم» في الركوع، «سمع الله لمن حمده، ربنا ولك الحمد»، «سبحان ربي الأعلى» في السجود، «رب اغفر لي» بين السجدتين، والتشهد الأول والجلوس له.',
          'المبطلات: ترك ركن أو شرط عمداً، الكلام العمد لغير مصلحة الصلاة، الأكل والشرب عمداً، الضحك بالقهقهة، الحدث (نقض الوضوء)، والحركة الكثيرة المتوالية لغير حاجة.',
        ],
      },
      {
        title: 'صلاة الجماعة والجمعة والأعذار',
        icon: '🤲',
        items: [
          'صلاة الجماعة في المسجد واجبة على الرجال القادرين وتُفضل صلاة الفذ بسبع وعشرين درجة.',
          'صلاة الجمعة فرض عين على كل ذكر مسلم حر مكلف مقيم لا عذر له.',
          'شرع الله للمسافر قصر الصلاة الرباعية إلى ركعتين، والجمع بين الظهر والعصر، وبين المغرب والعشاء للمسافر أو المريض أو عند المطر الشديد.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'كتاب الصلاة — الموسوعة الفقهية',
        sourceName: 'الدرر السنية',
        description: 'تفصيل شامل لأحكام الصلاة، شروطها، أركانها، واجباتها، سننها، وسجود السهو.',
        url: 'https://dorar.net/feqhia/669',
      },
      {
        title: 'أحكام الصلاة وفتاواها',
        sourceName: 'الإسلام سؤال وجواب',
        description: 'إجابات فقهية مفصلة في شروط الصلاة ومبطلاتها وصلاة الجماعة والجمعة.',
        url: 'https://islamqa.info/ar/categories/topics/71',
      },
      {
        title: 'صفة صلاة النبي ﷺ',
        sourceName: 'الإسلام سؤال وجواب',
        description: 'بيان كيفية أداء الصلاة الصحيحة خطوة بخطوة كما وردت في السنة النبوية.',
        url: 'https://islamqa.info/ar/categories/topics/98',
      },
      {
        title: 'فتاوى الصلاة وأحكامها',
        sourceName: 'إسلام ويب',
        description: 'بوابة فتاوى الصلاة، أحكام القصر والجمع، وصلاة المريض والمسافر.',
        url: 'https://www.islamweb.net/ar/fatawa/1324/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9',
      },
    ],
  },
  {
    id: 'zakah',
    numberLabel: 'الركن الثالث',
    title: 'إيتاء الزكاة',
    fullTitle: 'الركن الثالث: إيتاء الزكاة المفروضة',
    icon: '🪙',
    summary: 'فريضة مالية تطهّر المال وتزكّي النفس، وتُسهم في تكافل المجتمع ومواساة الفقراء.',
    evidenceTitle: 'الدليل من القرآن الكريم والسنة النبوية',
    evidenceText:
      'قال الله تعالى: ﴿وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ۚ وَمَا تُقَدِّمُوا لِأَنفُسِكُم مِّنْ خَيْرٍ تَجِدُوهُ عِندَ اللَّهِ﴾ [البقرة: 110]، وقال تعالى: ﴿خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِم بِهَا﴾ [التوبة: 103].',
    evidenceSource: 'سورة البقرة: 110 • سورة التوبة: 103',
    sections: [
      {
        title: 'حكم الزكاة وشروط وجوبها',
        icon: '📜',
        items: [
          'الزكاة فريضة محكمة وركن عظيم من أركان الإسلام، قرينة الصلاة في كتاب الله، وتجب في مال المسلم إذا توفرت شروطها.',
          '1. الإسلام: فلا تجب على غير المسلم.',
          '2. الحرية والملك التام للمال.',
          '3. بلوغ النصاب الشرعي (الحد الأدنى الذي حدده الشرع لوجوب الزكاة).',
          '4. مرور الحول (سنة هجرية كاملة) على المال في غير الزروع والثمار والمعدن والركاز.',
        ],
      },
      {
        title: 'الأموال التي تجب فيها الزكاة ومقاديرها',
        icon: '💰',
        items: [
          'الأوراق النقدية والذهب والفضة: نصاب الذهب 85 غراماً من الذهب الخالص (أو ما يعادله من العملات النقدية)، ونصاب الفضة 595 غراماً، والمقدار الواجب فيها ربع العُشر (2.5%) بعد مرور الحول.',
          'عروض التجارة (البضائع المعدة للبيع والربح): تُقوَّم بسعر السوق عند تمام الحول ويُخرج منها ربع العشر (2.5%).',
          'الزروع والثمار (ما يُكال ويُدخر): نصابها خمسة أوسق (~612 كغ)، وزكاتها يوم الحصاد 10% إن سُقيت بغير مؤنة (كالمطر)، و5% إن سُقيت بمؤنة وآلات.',
          'بهيمة الأنعام (الإبل والبقر والغنم السائمة): تجب فيها الزكاة وفق أنصبة محددة شرعاً.',
        ],
      },
      {
        title: 'مصارف الزكاة الثمانية الشرعية',
        icon: '🤝',
        items: [
          'حدّدها الله تعالى في سورة التوبة [الآية 60]: ﴿إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ﴾.',
          'فلا تُصرف الزكاة إلا في هذه الأصناف الثمانية، ولا يجوز دفعها للأصول (الآباء والأجداد) أو الفروع (الأبناء والأحفاد) ممن تلزم المزكي نفقتهم.',
        ],
      },
      {
        title: 'زكاة الفطر وحكمها',
        icon: '🌾',
        items: [
          'زكاة الفطر فريضة على كل مسلم صغير أو كبير، ذكر أو أنثى، يُخرجها عن نفسه وعمن يعول إذا وجد فضل قوت يوم العيد وليلته.',
          'مقدارها: صاع من غالب قوت أهل البلد (كالتمر أو الأرز أو القمح، ويعادل قرابة 2.5 إلى 3 كيلوغرامات تقريباً).',
          'وقتها: تُخرج قبل صلاة العيد، ويجوز إخراجها قبل العيد بيوم أو يومين، ويحرم تأخيرها عن صلاة العيد لغير عذر.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'كتاب الزكاة — الموسوعة الفقهية',
        sourceName: 'الدرر السنية',
        description: 'مرجع فقهي شامل في شروط الزكاة، الأنصبة، زكاة الأموال والذهب والتجارة، والمصارف.',
        url: 'https://dorar.net/feqhia/2085',
      },
      {
        title: 'أحكام الزكاة وحسابها',
        sourceName: 'الإسلام سؤال وجواب',
        description: 'إجابات علمية دقيقة لحساب زكاة المال والراتب والأسهم والذهب وزكاة الفطر.',
        url: 'https://islamqa.info/ar/categories/topics/99',
      },
      {
        title: 'مصارف الزكاة ومستحقوها',
        sourceName: 'الإسلام سؤال وجواب',
        description: 'توضيح الأصناف الثمانية التي تُصرف لها الزكاة وضوابط إخراجها.',
        url: 'https://islamqa.info/ar/categories/topics/101',
      },
      {
        title: 'فتاوى الزكاة الشرعية',
        sourceName: 'إسلام ويب',
        description: 'فتاوى شاملة حول زكاة النقدين وعروض التجارة والديون وزكاة الفطر.',
        url: 'https://www.islamweb.net/ar/fatawa/1568/%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9',
      },
    ],
  },
  {
    id: 'sawm',
    numberLabel: 'الركن الرابع',
    title: 'صوم رمضان',
    fullTitle: 'الركن الرابع: صوم شهر رمضان المبارك',
    icon: '🌙',
    summary: 'التعبد لله بالإمساك عن المفطرات من طلوع الفجر الصادق إلى غروب الشمس إيماناً واحتساباً.',
    evidenceTitle: 'الدليل من القرآن الكريم والسنة النبوية',
    evidenceText:
      'قال الله تعالى: ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ﴾ [البقرة: 183]، وقال النبي ﷺ: «مَن صامَ رَمَضانَ إيمانًا واحْتِسابًا غُفِرَ له ما تَقَدَّمَ مِن ذَنْبِهِ» (متفق عليه).',
    evidenceSource: 'سورة البقرة: 183 • صحيح البخاري ومسلم',
    sections: [
      {
        title: 'حكم صوم رمضان وشروط وجوبه وصحته',
        icon: '📜',
        items: [
          'صيام شهر رمضان فرض عين على كل مسلم مكلف (بالغ عاقل) قادر على الصيام مقيم غير مسافر خالٍ من الموانع.',
          'يُشترط لصحة صيام المرأة خلوها من الحيض والنفاس، فإذا طهرت وجب عليها قضاء الأيام التي أفطرتها.',
        ],
      },
      {
        title: 'أركان الصيام الأساسية',
        icon: '🌙',
        items: [
          '1. النية: ويشترط تبييت النية من الليل في صيام الفرض قبل طلوع الفجر؛ لحديث: «من لم يجمع الصيام قبل الفجر فلا صيام له».',
          '2. الإمساك عن جميع المفطرات من طلوع الفجر الصادق حتى غروب الشمس تماماً.',
        ],
      },
      {
        title: 'مبطلات الصيام (المفطرات)',
        icon: '⚠️',
        items: [
          '1. الأكل والشرب عمداً؛ أما من أكل أو شرب ناسياً فصومه صحيح ويُتمه، فإنما أطعمه الله وسقاه.',
          '2. الجماع في نهار رمضان (ويوجب القضاء مع الكفارة المغلظة).',
          '3. إنزال المني اختياراً بمباشرة أو نحوها (أما الاحتلام بغير اختيار فلا يُفطر).',
          '4. القيء عمداً (استدعاء القيء)، بخلاف ما غلب الصائم وخرج بغير اختياره.',
          '5. ما كان في معنى الأكل والشرب كالإبر المغذية ونقل الدم.',
          '6. خروج دم الحيض أو النفاس ولو قبل الغروب بلحظة.',
        ],
      },
      {
        title: 'الأعذار المبيحة للفطر وأحكام القضاء والفدية',
        icon: '🩺',
        items: [
          'المريض مرضاً يُرجى برؤه والمسافر سفراً تقصر فيه الصلاة: يُباح لهما الفطر وعليهما القضاء بعد رمضان.',
          'الكبير العاجز والمريض مرضاً مزمناً لا يُرجى برؤه: يُفطران ويُطعمان عن كل يوم مسكيناً (نصف صاع من قوت البلد).',
          'الحامل والمرضع إذا خافتا على نفسيهما أو ولديهما: تفطران وتقضيان عند الاستطاعة على تفصيل معروف عند أهل العلم.',
        ],
      },
      {
        title: 'سنن الصيام وآدابه',
        icon: '🌟',
        items: [
          'السحور وتأخيره إلى قبيل الفجر؛ ففي السحور بركة، وتعجيل الفطر فور تحقق غروب الشمس على رطبات أو تمر أو ماء.',
          'حفظ اللسان والجوارح عن اللغو والرفث والغيبة، والإكثار من تلاوة القرآن والدعاء والصدقة وقيام التراويح وتحري ليلة القدر في العشر الأواخر.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'كتاب الصوم — الموسوعة الفقهية',
        sourceName: 'الدرر السنية',
        description: 'تفصيل شامل لأحكام الصيام، شروطه، المفطرات المعاصرة، الأعذار، وليلة القدر والاعتكاف.',
        url: 'https://dorar.net/feqhia/2622',
      },
      {
        title: 'أحكام الصيام وفتاوى رمضان',
        sourceName: 'الإسلام سؤال وجواب',
        description: 'موسوعة فتاوى الصوم، صيام المسافر والمريض، وحكم القطرات والحقن ونحوها.',
        url: 'https://islamqa.info/ar/categories/topics/108',
      },
      {
        title: 'مفسدات الصوم وأحكام القضاء',
        sourceName: 'الإسلام سؤال وجواب',
        description: 'بيان ما يُفسد الصيام وما لا يُفسده مع الأدلة الشرعية.',
        url: 'https://islamqa.info/ar/categories/topics/115',
      },
      {
        title: 'فتاوى الصيام وأحكام شهر رمضان',
        sourceName: 'إسلام ويب',
        description: 'فتاوى متكاملة في الصيام والقضاء والفدية وزكاة الفطر والاعتكاف.',
        url: 'https://www.islamweb.net/ar/fatawa/1642/%D8%A7%D9%84%D8%B5%D9%8A%D8%A7%D9%85',
      },
    ],
  },
  {
    id: 'hajj',
    numberLabel: 'الركن الخامس',
    title: 'حج البيت',
    fullTitle: 'الركن الخامس: حج البيت الحرام لمن استطاع إليه سبيلاً',
    icon: '🕋',
    summary: 'قصد بيت الله الحرام بمكة المكرمة لأداء مناسك الحج في أشهر معلومات لمن استطاع إليه سبيلاً.',
    evidenceTitle: 'الدليل من القرآن الكريم والسنة النبوية',
    evidenceText:
      'قال الله تعالى: ﴿وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا ۚ وَمَن كَفَرَ فَإِنَّ اللَّهَ غَنِيٌّ عَنِ الْعَالَمِينَ﴾ [آل عمران: 97]، وقال ﷺ: «الْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلَّا الْجَنَّةُ» (متفق عليه).',
    evidenceSource: 'سورة آل عمران: 97 • صحيح البخاري ومسلم',
    sections: [
      {
        title: 'حكم الحج وشروط وجوبه',
        icon: '📜',
        items: [
          'الحج واجب على الفور مرة واحدة في العمر على كل مسلم مستطيع؛ وما زاد على ذلك فهو تطوع.',
          'شروط وجوبه خمسة: الإسلام، والعقل، والبلوغ، والحرية، والاستطاعة (القدرة البدنية والمالية مع أمن الطريق، ويُشترط للمرأة وجود المحرم).',
        ],
      },
      {
        title: 'أنواع النسك الثلاثة في الحج',
        icon: '🕋',
        items: [
          '1. التمتع (وهو الأفضل لمن لم يسق الهدي): يُحرم بالعمرة وحدها في أشهر الحج، ثم يتحلل منها بالكامل، ثم يُحرم بالحج يوم الثامن من ذي الحجة، وعليه هدي.',
          '2. القِران: يُحرم بالحج والعمرة معاً في نسك واحد ولا يتحلل إلا يوم النحر، وعليه هدي.',
          '3. الإفراد: يُحرم بالحج وحده ولا يتحلل إلا يوم النحر، وليس عليه هدي.',
        ],
      },
      {
        title: 'أركان الحج الأربعة (لا يصح الحج بدونها)',
        icon: '⭐',
        items: [
          '1. الإحرام: وهو نية الدخول في النسك، ويُسن التجرد من المخيط للرجل والتلبية.',
          '2. الوقوف بعرفة: وهو ركن الحج الأعظم؛ من زوال شمس يوم التاسع إلى فجر يوم النحر، لقوله ﷺ: «الحج عرفة».',
          '3. طواف الإفاضة (طواف الزيارة): سبعة أشواط حول الكعبة المشرفة.',
          '4. السعي بين الصفا والمروة: سبعة أشواط يبدأ بالصفا ويختم بالمروة.',
        ],
      },
      {
        title: 'واجبات الحج (تركها عمداً يبطل التمام ويجبر السهو بالدم)',
        icon: '📋',
        items: [
          '1. الإحرام من الميقات المكاني المعتبر شرعاً.',
          '2. الوقوف بعرفة إلى غروب الشمس لمن وقف نهاراً.',
          '3. المبيت بمزدلفة ليلة النحر.',
          '4. المبيت بمنى ليالي أيام التشريق.',
          '5. رمي الجمار (جمرة العقبة يوم العيد، والجمرات الثلاث أيام التشريق).',
          '6. الحلق أو التقصير (والحلق أفضل للرجال، والمرأة تقصّر قدر أنملة).',
          '7. طواف الوداع عند مغادرة مكة (ويسقط عن الحائض والنفساء).',
        ],
      },
      {
        title: 'محظورات الإحرام',
        icon: '🚫',
        items: [
          'حلق الشعر أو قص الأظافر، والتطيب بعد عقد الإحرام، ولبس المخيط للرجل (أما المرأة فتلبس ملابسها الشرعية دون النقاب والقفازين).',
          'تغطية الرأس للرجل بملاصق، وقتل صيد البر، وعقد النكاح، والجماع ومقدماته.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'كتاب الحج — الموسوعة الفقهية',
        sourceName: 'الدرر السنية',
        description: 'شرح مفصل لأحكام الحج والعمرة، المواقيت، الأركان، الواجبات، ومحظورات الإحرام.',
        url: 'https://dorar.net/feqhia/2873',
      },
      {
        title: 'أحكام الحج والعمرة والهدي',
        sourceName: 'الإسلام سؤال وجواب',
        description: 'فتاوى شاملة للمعتمر والحاج حول الاستطاعة، النسك، والرمي والطواف.',
        url: 'https://islamqa.info/ar/categories/topics/126',
      },
      {
        title: 'صفة الحج والعمرة بالتفصيل',
        sourceName: 'الإسلام سؤال وجواب',
        description: 'دليل عملي لصفة أداء مناسك الحج والعمرة يوماً بيوم على هدي النبي ﷺ.',
        url: 'https://islamqa.info/ar/categories/topics/138',
      },
      {
        title: 'فتاوى الحج والعمرة',
        sourceName: 'إسلام ويب',
        description: 'مجموعة فتاوى موثقة حول مناسك الحج والعمرة وأخطاء الحجاج.',
        url: 'https://www.islamweb.net/ar/fatawa/1748/%D8%A7%D9%84%D8%AD%D8%AC-%D9%88%D8%A7%D9%84%D8%B9%D9%85%D8%B1%D8%A9',
      },
    ],
  },
];

export const PILLARS_HADITH_FR = {
  text: '« L’Islam est bâti sur cinq piliers : attester qu’il n’y a de divinité digne d’adoration qu’Allah et que Muhammad est le Messager d’Allah, accomplir la prière, acquitter la Zakat, accomplir le pèlerinage (Hajj) et jeûner le mois de Ramadan. »',
  source: 'Rapporté par Abdullah ibn Umar (qu’Allah les agrée) — Unanimement reconnu authentique (Al-Bukhari & Muslim)',
};

export const ISLAM_PILLARS_FR: IslamPillar[] = [
  {
    id: 'shahadah',
    numberLabel: '1er Pilier',
    title: 'La Shahada',
    fullTitle: 'Attester qu’il n’y a de divinité qu’Allah et que Muhammad est Son Messager ﷺ',
    icon: '☝️',
    summary: 'La clé de l’entrée en Islam, le fondement de la religion et l’essence du monothéisme pur (Tawhid).',
    evidenceTitle: 'Preuve du Saint Coran et de la Sunna',
    evidenceText:
      'Allah le Très-Haut dit : « Allah atteste, et aussi les Anges et les doués de science, qu’il n’y a point de divinité à part Lui, le Mainteneur de la justice. Point de divinité à part Lui, le Puissant, le Sage ! » [Al-Imran : 18], et Il dit : « Sache donc qu’en vérité, il n’y a point de divinité à part Allah » [Muhammad : 19].',
    evidenceSource: 'Sourate Al-Imran : 18 • Sourate Muhammad : 19',
    sections: [
      {
        title: 'Statut de la Shahada et sa place en Islam',
        icon: '📜',
        items: [
          'La double attestation de foi est le premier et le plus grand pilier de l’Islam ; l’Islam d’une personne n’est valide et aucune œuvre n’est acceptée sans elle.',
          'Elle est le fondement de la religion et du Tawhid. Quiconque la prononce en connaissant son sens et en agissant selon ses exigences entre en Islam.',
        ],
      },
      {
        title: 'Sens de « La ilaha illa Allah » et ses deux piliers',
        icon: '✨',
        items: [
          'Signification : Il n’y a nulle divinité méritant l’adoration en vérité, sur terre comme au ciel, hormis Allah seul sans associé.',
          'Le pilier de négation (« La ilaha ») : nier toute divinité et toute adoration envers tout autre qu’Allah (idoles ou créatures).',
          'Le pilier d’affirmation (« illa Allah ») : consacrer exclusivement toutes les formes d’adoration (invocation, prière, vœu, sacrifice, confiance) à Allah seul.',
        ],
      },
      {
        title: 'Les sept conditions de « La ilaha illa Allah »',
        icon: '🔑',
        items: [
          '1. La science (Al-Ilm) : connaître sa signification (négation et affirmation), à l’opposé de l’ignorance.',
          '2. La certitude absolue (Al-Yaqin), à l’opposé du doute.',
          '3. L’acceptation du cœur et de la langue, à l’opposé du rejet.',
          '4. La soumission et l’obéissance à ce qu’elle implique, à l’opposé du délaissement.',
          '5. La véracité du cœur, à l’opposé de l’hypocrisie et du mensonge.',
          '6. La sincérité exclusive pour Allah, à l’opposé du polythéisme et de l’ostentation.',
          '7. L’amour de cette parole et de ses adeptes, à l’opposé de la haine.',
        ],
      },
      {
        title: 'Sens de « Muhammadun Rasulu-llah ﷺ » et ses implications',
        icon: '🌿',
        items: [
          '1. Croire véridiquement à tout ce qu’il ﷺ a rapporté d’Allah et de l’Invisible.',
          '2. Lui obéir ﷺ dans ses commandements obligatoires et recommandés.',
          '3. S’écarter de tout ce qu’il a interdit et réprouvé.',
          '4. N’adorer Allah que conformément à sa législation ﷺ, sans innovation religieuse.',
        ],
      },
      {
        title: 'Ce qui préserve la Shahada et ce qui l’annule',
        icon: '🛡️',
        items: [
          'Elle est préservée par la concrétisation du Tawhid pur, le culte exclusif voué à Allah et le suivi de la Sunna du Prophète ﷺ.',
          'Elle est annulée par le polythéisme majeur (Shirk), le rejet d’un précepte religieux connu par nécessité ou la moquerie envers Allah, Ses versets ou Son Messager ﷺ.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Encyclopédie du Dogme — Tawhid et Shahada',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Encyclopédie scientifique authentifiée sur le dogme islamique, la foi et le Tawhid.',
        url: 'https://dorar.net/aqeeda',
      },
      {
        title: 'Règles du Tawhid et de l’attestation de foi',
        sourceName: 'IslamQA',
        description: 'Réponses argumentées sur le sens de La ilaha illa Allah, ses conditions et ses implications.',
        url: 'https://islamqa.info/ar/categories/topics/15',
      },
      {
        title: 'Fondements de la croyance islamique',
        sourceName: 'IslamQA',
        description: 'Fatwas juridiques sur les fondements du dogme et ce qui annule la foi.',
        url: 'https://islamqa.info/ar/categories/topics/3',
      },
      {
        title: 'Fatwas sur le dogme et le monothéisme',
        sourceName: 'IslamWeb',
        description: 'Recueil complet de fatwas authentifiées concernant la croyance et la Shahada.',
        url: 'https://www.islamweb.net/ar/fatawa/4/%D8%A7%D9%84%D8%B9%D9%82%D9%8A%D8%AF%D8%A9-%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A%D8%A9',
      },
    ],
  },
  {
    id: 'salah',
    numberLabel: '2e Pilier',
    title: 'La Prière (As-Salat)',
    fullTitle: '2e Pilier : Accomplir les cinq prières quotidiennes obligatoires',
    icon: '🕌',
    summary: 'Le pilier central de l’Islam après la Shahada, et la première œuvre sur laquelle le serviteur sera jugé.',
    evidenceTitle: 'Preuve du Saint Coran et de la Sunna',
    evidenceText:
      'Allah le Très-Haut dit : « Soyez assidus aux Salats et surtout la Salat médiane ; et tenez-vous debout devant Allah, avec humilité » [Al-Baqara : 238], et Il dit : « La Salat demeure, pour les croyants, une prescription, à des temps déterminés » [An-Nisa : 103].',
    evidenceSource: 'Sourate Al-Baqara : 238 • Sourate An-Nisa : 103',
    sections: [
      {
        title: 'Statut de la prière et sa place dans la Charia',
        icon: '📜',
        items: [
          'La prière est une obligation individuelle pour tout musulman pubère et doué de raison : cinq prières par jour et nuit — Fajr (2 rak’at), Dhuhr (4), Asr (4), Maghrib (3) et Isha (4).',
          'Elle est le pilier de la religion et le lien direct entre le serviteur et son Seigneur ; elle ne tombe pas tant que la raison est présente (le malade prie debout, assis ou allongé selon sa capacité).',
        ],
      },
      {
        title: 'Conditions de validité de la prière (avant de commencer)',
        icon: '💧',
        items: [
          '1. L’Islam, la raison et l’âge de discernement.',
          '2. L’entrée de l’heure légale de la prière.',
          '3. La purification des impuretés rituelles majeure et mineure (ablutions, bain rituel ou tayammum en cas d’excuse).',
          '4. La propreté du corps, des vêtements et du lieu de prière.',
          '5. Couvrir la ’Awra (pudeur) et s’orienter vers la Qibla (la Sainte Kaaba).',
          '6. L’intention dans le cœur pour déterminer la prière accomplie.',
        ],
      },
      {
        title: 'Piliers de la prière (indispensables même par oubli)',
        icon: '🕌',
        items: [
          'Se tenir debout dans la prière obligatoire si possible, le Takbir d’entrée (« Allahu Akbar ») et la récitation d’Al-Fatiha à chaque rak’a.',
          'L’inclinaison (Ruku’), le redressement debout, la prosternation (Sujud) sur les sept membres, le relèvement et l’assise entre les deux prosternations.',
          'La sérénité (Tuma’ninah) dans chaque pilier, l’ordre entre eux, le dernier Tashahhud et son assise, la prière sur le Prophète ﷺ et les deux salutations finales.',
        ],
      },
      {
        title: 'Obligations de la prière et ce qui l’annule',
        icon: '⚖️',
        items: [
          'Obligations (compensées par la prosternation d’oubli en cas d’inattention) : les takbirs de transition, « Subhana Rabbiyal-Azim » en Ruku’, « Sami’allahu liman hamidah, Rabbana wa lakal-hamd », « Subhana Rabbiyal-A’la » en Sujud, « Rabbi ghfir li » entre les deux prosternations, et le premier Tashahhud.',
          'Annulatifs : délaisser volontairement un pilier ou une condition, parler délibérément hors besoin de la prière, manger ou boire volontairement, rire aux éclats, rompre ses ablutions ou multiplier les mouvements inutiles.',
        ],
      },
      {
        title: 'Prière en groupe, du vendredi et dispenses',
        icon: '🤲',
        items: [
          'La prière en groupe à la mosquée est obligatoire pour les hommes capables et surpasse la prière individuelle de vingt-sept degrés.',
          'La prière du vendredi (Jumu’ah) est obligatoire pour tout homme musulman résident sans excuse valable.',
          'Le voyageur a le droit de raccourcir les prières de 4 rak’at à 2, et de regrouper Dhuhr/Asr ainsi que Maghrib/Isha en voyage, maladie ou pluie abondante.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Le Livre de la Prière — Encyclopédie de Fiqh',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Détail complet des règles de la prière, conditions, piliers, obligations et prosternation d’oubli.',
        url: 'https://dorar.net/feqhia/669',
      },
      {
        title: 'Règles et fatwas sur la prière',
        sourceName: 'IslamQA',
        description: 'Réponses détaillées sur les conditions de la prière, les annulatifs et le vendredi.',
        url: 'https://islamqa.info/ar/categories/topics/71',
      },
      {
        title: 'La description de la prière du Prophète ﷺ',
        sourceName: 'IslamQA',
        description: 'Explication étape par étape de la manière d’accomplir la prière selon la Sunna.',
        url: 'https://islamqa.info/ar/categories/topics/98',
      },
      {
        title: 'Fatwas sur la prière et ses règles',
        sourceName: 'IslamWeb',
        description: 'Portail des fatwas sur le raccourcissement, le regroupement et la prière du malade.',
        url: 'https://www.islamweb.net/ar/fatawa/1324/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9',
      },
    ],
  },
  {
    id: 'zakah',
    numberLabel: '3e Pilier',
    title: 'La Zakat',
    fullTitle: '3e Pilier : Acquitter l’aumône légale obligatoire (Zakat)',
    icon: '🪙',
    summary: 'Une obligation financière qui purifie les biens et les âmes, et soutient la solidarité envers les nécessiteux.',
    evidenceTitle: 'Preuve du Saint Coran et de la Sunna',
    evidenceText:
      'Allah le Très-Haut dit : « Et accomplissez la Salat et acquittez la Zakat. Et tout ce que vous faites de bien pour vous-mêmes, vous le retrouverez auprès d’Allah » [Al-Baqara : 110], et Il dit : « Prélève de leurs biens une Sadaqa par laquelle tu les purifies et les bénis » [At-Tawba : 103].',
    evidenceSource: 'Sourate Al-Baqara : 110 • Sourate At-Tawba : 103',
    sections: [
      {
        title: 'Statut de la Zakat et conditions d’obligation',
        icon: '📜',
        items: [
          'La Zakat est une obligation majeure et un pilier essentiel associé à la prière dans le Coran dès que ses conditions sont réunies.',
          '1. L’Islam : elle n’est pas obligatoire pour le non-musulman.',
          '2. La liberté et la pleine propriété du bien.',
          '3. Atteindre le seuil minimum légal (le Nisab).',
          '4. L’écoulement d’une année lunaire complète (Hawl), sauf pour les récoltes et minerais.',
        ],
      },
      {
        title: 'Biens soumis à la Zakat et leurs taux',
        icon: '💰',
        items: [
          'Monnaies, or et argent : le Nisab de l’or est de 85 g d’or pur (ou son équivalent monétaire), celui de l’argent est de 595 g ; le taux dû est de 2,5 % après une année lunaire.',
          'Marchandises commerciales : évaluées au prix du marché à la fin de l’année lunaire avec versement de 2,5 %.',
          'Récoltes et fruits conservables : le Nisab est de 5 wasqs (~612 kg) ; le taux est de 10 % si arrosés naturellement, et 5 % si irrigués par effort ou machines.',
          'Troupeaux (chameaux, bovins, ovins en pâturage libre) : soumis à la Zakat selon les seuils fixés par la Sunna.',
        ],
      },
      {
        title: 'Les huit catégories de bénéficiaires de la Zakat',
        icon: '🤝',
        items: [
          'Allah les a fixées dans sourate At-Tawba [60] : « Les aumônes ne sont destinées qu’aux pauvres, aux indigents, à ceux qui y travaillent, à ceux dont les cœurs sont à gagner, à l’affranchissement des jougs, aux endettés, dans le sentier d’Allah et au voyageur en détresse. »',
          'La Zakat ne peut être versée qu’à ces huit catégories, et il n’est pas permis de la donner aux ascendants (parents) ou descendants (enfants) dont la charge nous incombe.',
        ],
      },
      {
        title: 'La Zakat Al-Fitr et ses règles',
        icon: '🌾',
        items: [
          'Zakat Al-Fitr est obligatoire pour chaque musulman (jeune ou âgé, homme ou femme) disposant de plus que sa nourriture du jour et de la nuit de l’Aïd.',
          'Montant : un Sa’ de la denrée de base du pays (dattes, riz, blé..., soit environ 2,5 à 3 kg).',
          'Moment : elle est versée avant la prière de l’Aïd (permis 1 à 2 jours avant) et il est interdit de la retarder après la prière sans excuse.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Le Livre de la Zakat — Encyclopédie de Fiqh',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Référence complète sur les conditions de la Zakat, les seuils (Nisab), l’or, le commerce et les bénéficiaires.',
        url: 'https://dorar.net/feqhia/2085',
      },
      {
        title: 'Règles de la Zakat et son calcul',
        sourceName: 'IslamQA',
        description: 'Réponses précises pour calculer la Zakat sur l’épargne, les salaires, l’or et Zakat Al-Fitr.',
        url: 'https://islamqa.info/ar/categories/topics/99',
      },
      {
        title: 'Les ayants droit de la Zakat',
        sourceName: 'IslamQA',
        description: 'Explication des huit catégories de bénéficiaires et des règles de distribution.',
        url: 'https://islamqa.info/ar/categories/topics/101',
      },
      {
        title: 'Fatwas sur la Zakat',
        sourceName: 'IslamWeb',
        description: 'Fatwas complètes sur la Zakat des biens, du commerce, des dettes et d’Al-Fitr.',
        url: 'https://www.islamweb.net/ar/fatawa/1568/%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9',
      },
    ],
  },
  {
    id: 'sawm',
    numberLabel: '4e Pilier',
    title: 'Le Jeûne (As-Sawm)',
    fullTitle: '4e Pilier : Le jeûne du mois béni de Ramadan',
    icon: '🌙',
    summary: 'Adorer Allah en s’abstenant de tout ce qui rompt le jeûne, de l’aube véritable jusqu’au coucher du soleil, avec foi et espoir de récompense.',
    evidenceTitle: 'Preuve du Saint Coran et de la Sunna',
    evidenceText:
      'Allah le Très-Haut dit : « Ô les croyants ! On vous a prescrit le jeûne comme on l’a prescrit à ceux d’avant vous, ainsi atteindrez-vous la piété » [Al-Baqara : 183], et le Prophète ﷺ a dit : « Quiconque jeûne Ramadan avec foi et espoir de récompense verra ses péchés passés pardonnés » (Al-Bukhari & Muslim).',
    evidenceSource: 'Sourate Al-Baqara : 183 • Sahih Al-Bukhari & Muslim',
    sections: [
      {
        title: 'Statut du jeûne de Ramadan et ses conditions',
        icon: '📜',
        items: [
          'Le jeûne de Ramadan est une obligation individuelle pour tout musulman responsable (pubère, doué de raison), capable, résident et sans empêchement légal.',
          'Pour la femme, l’absence de menstrues ou de lochies est requise ; une fois purifiée, elle rattrape les jours manqués.',
        ],
      },
      {
        title: 'Les deux piliers fondamentaux du jeûne',
        icon: '🌙',
        items: [
          '1. L’intention (An-Niyyah) : elle doit être formulée durant la nuit avant l’aube pour le jeûne obligatoire.',
          '2. L’abstention de tout ce qui annule le jeûne, depuis l’apparition de l’aube véritable (Fajr) jusqu’au coucher complet du soleil (Maghrib).',
        ],
      },
      {
        title: 'Ce qui rompt le jeûne (Al-Mufattirat)',
        icon: '⚠️',
        items: [
          '1. Manger ou boire délibérément (celui qui mange ou boit par oubli poursuit son jeûne qui reste valide).',
          '2. Les rapports conjugaux durant la journée de Ramadan (obligeant le rattrapage et l’expiation majeure).',
          '3. L’émission volontaire de sperme (tandis que la pollution nocturne involontaire ne rompt pas le jeûne).',
          '4. Le vomissement provoqué volontairement (à la différence du vomissement involontaire).',
          '5. Tout ce qui tient lieu de nourriture ou boisson, comme les perfusions nutritives et transfusions.',
          '6. L’écoulement des menstrues ou des lochies, même un instant avant le coucher du soleil.',
        ],
      },
      {
        title: 'Excuses autorisant la rupture, rattrapage et compensation',
        icon: '🩺',
        items: [
          'Le malade espérant la guérison et le voyageur : il leur est permis de rompre le jeûne et ils rattrapent les jours après Ramadan.',
          'La personne âgée incapable et le malade chronique incurable : ils rompent le jeûne et nourrissent un pauvre pour chaque jour manqué.',
          'La femme enceinte ou allaitante craignant pour elle-même ou son enfant : elle rompt le jeûne et rattrape dès qu’elle le peut.',
        ],
      },
      {
        title: 'Sunnas et bienséances du jeûne',
        icon: '🌟',
        items: [
          'Prendre le repas du Suhur en le retardant peu avant l’aube, et rompre rapidement le jeûne dès le coucher du soleil avec des dattes ou de l’eau.',
          'Préserver sa langue des futilités et de la médisance, multiplier la lecture du Coran, l’invocation, l’aumône, les prières de Tarawih et rechercher la Nuit du Destin.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Le Livre du Jeûne — Encyclopédie de Fiqh',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Détail complet des règles du jeûne, cas contemporains, excuses, Nuit du Destin et retraite pieuse.',
        url: 'https://dorar.net/feqhia/2622',
      },
      {
        title: 'Règles du jeûne et fatwas de Ramadan',
        sourceName: 'IslamQA',
        description: 'Fatwas sur le voyageur, le malade, les gouttes, injections et règles du jeûne.',
        url: 'https://islamqa.info/ar/categories/topics/108',
      },
      {
        title: 'Annulatifs du jeûne et rattrapage',
        sourceName: 'IslamQA',
        description: 'Explication avec preuves de ce qui invalide ou non le jeûne.',
        url: 'https://islamqa.info/ar/categories/topics/115',
      },
      {
        title: 'Fatwas sur le jeûne et Ramadan',
        sourceName: 'IslamWeb',
        description: 'Ensemble de fatwas sur le jeûne, le rattrapage, la Fidya et Zakat Al-Fitr.',
        url: 'https://www.islamweb.net/ar/fatawa/1642/%D8%A7%D9%84%D8%B5%D9%8A%D8%A7%D9%85',
      },
    ],
  },
  {
    id: 'hajj',
    numberLabel: '5e Pilier',
    title: 'Le Pèlerinage (Hajj)',
    fullTitle: '5e Pilier : Le pèlerinage à la Maison Sacrée pour qui en a les moyens',
    icon: '🕋',
    summary: 'Se rendre à la Maison Sacrée d’Allah à La Mecque pour accomplir les rites du Hajj durant les mois déterminés, pour qui en a la capacité.',
    evidenceTitle: 'Preuve du Saint Coran et de la Sunna',
    evidenceText:
      'Allah le Très-Haut dit : « Et c’est un devoir envers Allah pour les gens qui ont les moyens, d’aller faire le pèlerinage de la Maison » [Al-Imran : 97], et le Prophète ﷺ a dit : « Le Hajj agréé n’a d’autre récompense que le Paradis » (Al-Bukhari & Muslim).',
    evidenceSource: 'Sourate Al-Imran : 97 • Sahih Al-Bukhari & Muslim',
    sections: [
      {
        title: 'Statut du Hajj et conditions d’obligation',
        icon: '📜',
        items: [
          'Le Hajj est obligatoire une fois dans la vie pour tout musulman qui en a la capacité ; au-delà, il est surérogatoire.',
          'Cinq conditions : l’Islam, la raison, la puberté, la liberté et la capacité (physique, financière et sécurité du trajet, plus présence d’un Mahram pour la femme).',
        ],
      },
      {
        title: 'Les trois formes de rites du Hajj (An-Nusuk)',
        icon: '🕋',
        items: [
          '1. At-Tamattu’ (le meilleur pour qui n’amène pas d’offrande) : entrer en Ihram pour la Omra seule durant les mois du Hajj, se désacraliser, puis entrer en Ihram pour le Hajj le 8 Dhul-Hijjah (avec sacrifice d’une bête).',
          '2. Al-Qiran : formuler l’intention pour le Hajj et la Omra ensemble sans se désacraliser avant le jour du Sacrifice (avec offrande).',
          '3. Al-Ifrad : accomplir le Hajj seul sans Omra, sans offrande obligatoire.',
        ],
      },
      {
        title: 'Les quatre piliers du Hajj (sans lesquels il est invalide)',
        icon: '⭐',
        items: [
          '1. L’Ihram : l’intention d’entrer dans le rite sacré (avec Talbiyah et vêtements d’Ihram pour l’homme).',
          '2. La station à ’Arafat : le pilier majeur du Hajj, du zénith du 9 Dhul-Hijjah jusqu’à l’aube du 10 (« Le Hajj, c’est ’Arafat »).',
          '3. Le Tawaf Al-Ifadah : sept tours autour de la Sainte Kaaba.',
          '4. Le Sa’y entre Safa et Marwa : sept parcours commençant à Safa et finissant à Marwa.',
        ],
      },
      {
        title: 'Les sept obligations du Hajj (compensées en cas d’oubli)',
        icon: '📋',
        items: [
          '1. Entrer en Ihram depuis le Miqat géographique désigné.',
          '2. Rester à ’Arafat jusqu’au coucher du soleil pour celui qui y est arrivé de jour.',
          '3. Passer la nuit à Muzdalifah la veille de l’Aïd.',
          '4. Passer les nuits des jours de Tashriq à Mina.',
          '5. Lapider les stèles (Jamarat : la grande stèle le jour de l’Aïd, puis les trois durant les jours de Tashriq).',
          '6. Se raser la tête ou se raccourcir les cheveux (les femmes raccourcissent d’une phalange).',
          '7. Accomplir le Tawaf d’adieu (Tawaf Al-Wada’) en quittant La Mecque (dispensé en cas de menstrues ou lochies).',
        ],
      },
      {
        title: 'Interdits durant l’état d’Ihram',
        icon: '🚫',
        items: [
          'Couper les cheveux ou les ongles, se parfumer après l’Ihram, porter des vêtements cousus ajustés pour l’homme (la femme garde ses vêtements pudiques sans niqab ni gants).',
          'Se couvrir la tête pour l’homme, chasser le gibier terrestre, conclure un mariage et avoir des rapports conjugaux.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Le Livre du Hajj — Encyclopédie de Fiqh',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Explication détaillée des rites du Hajj et de la Omra, Miqats, piliers, obligations et interdits.',
        url: 'https://dorar.net/feqhia/2873',
      },
      {
        title: 'Règles du Hajj, de la Omra et de l’offrande',
        sourceName: 'IslamQA',
        description: 'Fatwas complètes pour les pèlerins sur la capacité, les rites, les stèles et le Tawaf.',
        url: 'https://islamqa.info/ar/categories/topics/126',
      },
      {
        title: 'Description détaillée du Hajj et de la Omra',
        sourceName: 'IslamQA',
        description: 'Guide pratique jour par jour des rites du pèlerinage selon la Sunna du Prophète ﷺ.',
        url: 'https://islamqa.info/ar/categories/topics/138',
      },
      {
        title: 'Fatwas sur le Hajj et la Omra',
        sourceName: 'IslamWeb',
        description: 'Recueil de fatwas authentifiées concernant les rites et les erreurs fréquentes des pèlerins.',
        url: 'https://www.islamweb.net/ar/fatawa/1748/%D8%A7%D9%84%D8%AD%D8%AC-%D9%88%D8%A7%D9%84%D8%B9%D9%85%D8%B1%D8%A9',
      },
    ],
  },
];

export const PILLARS_HADITH_IT = {
  text: '«L’Islam è fondato su cinque pilastri: testimoniare che non vi è divinità degna di adorazione all’infuori di Allah e che Muhammad è il Messaggero di Allah, compiere la preghiera, versare la Zakat, compiere il pellegrinaggio (Hajj) e digiunare il mese di Ramadan.»',
  source: 'Riportato da Abdullah ibn Umar (che Allah sia compiaciuto di entrambi) — Autentico concordato (Al-Bukhari e Muslim)',
};

export const ISLAM_PILLARS_IT: IslamPillar[] = [
  {
    id: 'shahadah',
    numberLabel: '1° Pilastro',
    title: 'La Shahada',
    fullTitle: 'Testimoniare che non vi è divinità all’infuori di Allah e che Muhammad è il Suo Messaggero ﷺ',
    icon: '☝️',
    summary: 'La chiave per entrare nell’Islam, il fondamento della religione e l’essenza del monoteismo puro (Tawhid).',
    evidenceTitle: 'Prova dal Santo Corano e dalla Sunna',
    evidenceText:
      'Allah l’Altissimo dice: «Allah attesta che non vi è divinità all’infuori di Lui, e così gli angeli e coloro che possiedono la scienza, Egli che mantiene la giustizia. Non vi è divinità all’infuori di Lui, il Potente, il Saggio!» [Al-Imran: 18], e dice: «Sappi dunque che in verità non vi è divinità all’infuori di Allah» [Muhammad: 19].',
    evidenceSource: 'Sura Al-Imran: 18 • Sura Muhammad: 19',
    sections: [
      {
        title: 'Statuto della Shahada e sua posizione nell’Islam',
        icon: '📜',
        items: [
          'La doppia testimonianza di fede è il primo e il più grande pilastro dell’Islam; l’Islam di una persona non è valido e nessuna opera è accettata senza di essa.',
          'È il fondamento della religione e del Tawhid. Chi la pronuncia conoscendone il significato e agendo secondo le sue esigenze entra nell’Islam.',
        ],
      },
      {
        title: 'Significato di «La ilaha illa Allah» e i suoi due pilastri',
        icon: '✨',
        items: [
          'Significato: non vi è alcuna divinità che meriti l’adorazione in verità, sulla terra come in cielo, all’infuori di Allah solo, senza associati.',
          'Il pilastro della negazione («La ilaha»): negare ogni divinità e ogni adorazione verso chiunque altro all’infuori di Allah (idoli o creature).',
          'Il pilastro dell’affermazione («illa Allah»): dedicare esclusivamente tutte le forme di adorazione (invocazione, preghiera, voto, sacrificio, fiducia) ad Allah solo.',
        ],
      },
      {
        title: 'Le sette condizioni di «La ilaha illa Allah»',
        icon: '🔑',
        items: [
          '1. La scienza (Al-Ilm): conoscere il suo significato (negazione e affermazione), opposto dell’ignoranza.',
          '2. La certezza assoluta (Al-Yaqin), opposta del dubbio.',
          '3. L’accettazione del cuore e della lingua, opposta del rifiuto.',
          '4. La sottomissione e l’obbedienza a ciò che essa implica, opposte dell’abbandono.',
          '5. La veridicità del cuore, opposta dell’ipocrisia e della menzogna.',
          '6. La sincerità esclusiva per Allah, opposta del politeismo e dell’ostentazione.',
          '7. L’amore per questa parola e per i suoi seguaci, opposto dell’odio.',
        ],
      },
      {
        title: 'Significato di «Muhammadun Rasulu-llah ﷺ» e le sue implicazioni',
        icon: '🌿',
        items: [
          '1. Credere veridicamente a tutto ciò che egli ﷺ ha riferito da Allah e dall’Invisibile.',
          '2. Obbedirgli ﷺ nei suoi comandi obbligatori e raccomandati.',
          '3. Allontanarsi da tutto ciò che egli ha proibito e riprovato.',
          '4. Non adorare Allah se non conformemente alla sua legislazione ﷺ, senza innovazione religiosa.',
        ],
      },
      {
        title: 'Ciò che preserva la Shahada e ciò che la annulla',
        icon: '🛡️',
        items: [
          'È preservata dalla concretizzazione del Tawhid puro, dal culto esclusivo rivolto ad Allah e dal seguire la Sunna del Profeta ﷺ.',
          'È annullata dal politeismo maggiore (Shirk), dal rifiuto di un precetto religioso noto per necessità o dalla derisione verso Allah, i Suoi versetti o il Suo Messaggero ﷺ.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Enciclopedia del Dogma — Tawhid e Shahada',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Enciclopedia scientifica autenticata sul dogma islamico, la fede e il Tawhid.',
        url: 'https://dorar.net/aqeeda',
      },
      {
        title: 'Regole del Tawhid e della testimonianza di fede',
        sourceName: 'IslamQA',
        description: 'Risposte argomentate sul significato di La ilaha illa Allah, le sue condizioni e le sue implicazioni.',
        url: 'https://islamqa.info/ar/categories/topics/15',
      },
      {
        title: 'Fondamenti della credenza islamica',
        sourceName: 'IslamQA',
        description: 'Fatwa giuridiche sui fondamenti del dogma e su ciò che annulla la fede.',
        url: 'https://islamqa.info/ar/categories/topics/3',
      },
      {
        title: 'Fatwa sul dogma e il monoteismo',
        sourceName: 'IslamWeb',
        description: 'Raccolta completa di fatwa autenticate riguardanti la credenza e la Shahada.',
        url: 'https://www.islamweb.net/ar/fatawa/4/%D8%A7%D9%84%D8%B9%D9%82%D9%8A%D8%AF%D8%A9-%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A%D8%A9',
      },
    ],
  },
  {
    id: 'salah',
    numberLabel: '2° Pilastro',
    title: 'La Preghiera (As-Salat)',
    fullTitle: '2° Pilastro: Compiere le cinque preghiere quotidiane obbligatorie',
    icon: '🕌',
    summary: 'Il pilastro centrale dell’Islam dopo la Shahada, e la prima opera su cui il servo sarà giudicato.',
    evidenceTitle: 'Prova dal Santo Corano e dalla Sunna',
    evidenceText:
      'Allah l’Altissimo dice: «Siate assidui nelle Salat e soprattutto nella Salat mediana; e state in piedi davanti ad Allah, con umiltà» [Al-Baqara: 238], e dice: «La Salat resta, per i credenti, una prescrizione a tempi determinati» [An-Nisa: 103].',
    evidenceSource: 'Sura Al-Baqara: 238 • Sura An-Nisa: 103',
    sections: [
      {
        title: 'Statuto della preghiera e sua posizione nella Sharia',
        icon: '📜',
        items: [
          'La preghiera è un obbligo individuale per ogni musulmano pubere e dotato di ragione: cinque preghiere al giorno e alla notte — Fajr (2 rak’at), Dhuhr (4), Asr (4), Maghrib (3) e Isha (4).',
          'È il pilastro della religione e il legame diretto tra il servo e il suo Signore; non viene meno finché la ragione è presente (il malato prega in piedi, seduto o sdraiato secondo la sua capacità).',
        ],
      },
      {
        title: 'Condizioni di validità della preghiera (prima di iniziare)',
        icon: '💧',
        items: [
          '1. L’Islam, la ragione e l’età del discernimento.',
          '2. L’ingresso dell’orario legale della preghiera.',
          '3. La purificazione dalle impurità rituali maggiore e minore (abluzioni, bagno rituale o tayammum in caso di scusa).',
          '4. La pulizia del corpo, degli abiti e del luogo di preghiera.',
          '5. Coprire la ’Awra (pudore) e orientarsi verso la Qibla (la Santa Kaaba).',
          '6. L’intenzione nel cuore per determinare la preghiera compiuta.',
        ],
      },
      {
        title: 'Pilastri della preghiera (indispensabili anche per dimenticanza)',
        icon: '🕌',
        items: [
          'Stare in piedi nella preghiera obbligatoria se possibile, il Takbir d’ingresso («Allahu Akbar») e la recitazione di Al-Fatiha a ogni rak’a.',
          'L’inchino (Ruku’), il raddrizzamento in piedi, la prosternazione (Sujud) sulle sette membra, il rialzarsi e la seduta tra le due prosternazioni.',
          'La serenità (Tuma’ninah) in ogni pilastro, l’ordine tra essi, l’ultimo Tashahhud e la sua seduta, la preghiera sul Profeta ﷺ e i due saluti finali.',
        ],
      },
      {
        title: 'Obblighi della preghiera e ciò che la annulla',
        icon: '⚖️',
        items: [
          'Obblighi (compensati dalla prosternazione di dimenticanza in caso di disattenzione): i takbir di transizione, «Subhana Rabbiyal-Azim» in Ruku’, «Sami’allahu liman hamidah, Rabbana wa lakal-hamd», «Subhana Rabbiyal-A’la» in Sujud, «Rabbi ghfir li» tra le due prosternazioni, e il primo Tashahhud.',
          'Annullamenti: abbandonare volontariamente un pilastro o una condizione, parlare deliberatamente fuori dal bisogno della preghiera, mangiare o bere volontariamente, ridere a squarciagola, rompere le proprie abluzioni o moltiplicare i movimenti inutili.',
        ],
      },
      {
        title: 'Preghiera in gruppo, del venerdì e dispense',
        icon: '🤲',
        items: [
          'La preghiera in gruppo in moschea è obbligatoria per gli uomini capaci e supera la preghiera individuale di ventisette gradi.',
          'La preghiera del venerdì (Jumu’ah) è obbligatoria per ogni uomo musulmano residente senza scusa valida.',
          'Il viaggiatore ha il diritto di abbreviare le preghiere di 4 rak’at a 2, e di unire Dhuhr/Asr nonché Maghrib/Isha in viaggio, malattia o pioggia abbondante.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Il Libro della Preghiera — Enciclopedia di Fiqh',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Dettaglio completo delle regole della preghiera, condizioni, pilastri, obblighi e prosternazione di dimenticanza.',
        url: 'https://dorar.net/feqhia/669',
      },
      {
        title: 'Regole e fatwa sulla preghiera',
        sourceName: 'IslamQA',
        description: 'Risposte dettagliate sulle condizioni della preghiera, gli annullamenti e il venerdì.',
        url: 'https://islamqa.info/ar/categories/topics/71',
      },
      {
        title: 'La descrizione della preghiera del Profeta ﷺ',
        sourceName: 'IslamQA',
        description: 'Spiegazione passo dopo passo del modo di compiere la preghiera secondo la Sunna.',
        url: 'https://islamqa.info/ar/categories/topics/98',
      },
      {
        title: 'Fatwa sulla preghiera e le sue regole',
        sourceName: 'IslamWeb',
        description: 'Portale delle fatwa sull’abbreviazione, l’unione delle preghiere e la preghiera del malato.',
        url: 'https://www.islamweb.net/ar/fatawa/1324/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9',
      },
    ],
  },
  {
    id: 'zakah',
    numberLabel: '3° Pilastro',
    title: 'La Zakat',
    fullTitle: '3° Pilastro: Versare l’elemosina legale obbligatoria (Zakat)',
    icon: '🪙',
    summary: 'Un obbligo finanziario che purifica i beni e le anime, e sostiene la solidarietà verso i bisognosi.',
    evidenceTitle: 'Prova dal Santo Corano e dalla Sunna',
    evidenceText:
      'Allah l’Altissimo dice: «E compite la Salat e versate la Zakat. E tutto il bene che fate per voi stessi, lo ritroverete presso Allah» [Al-Baqara: 110], e dice: «Preleva dai loro beni un’elemosina (Sadaqa) con cui li purifichi e li benedici» [At-Tawba: 103].',
    evidenceSource: 'Sura Al-Baqara: 110 • Sura At-Tawba: 103',
    sections: [
      {
        title: 'Statuto della Zakat e condizioni di obbligo',
        icon: '📜',
        items: [
          'La Zakat è un obbligo maggiore e un pilastro essenziale associato alla preghiera nel Corano non appena le sue condizioni sono riunite.',
          '1. L’Islam: non è obbligatoria per il non musulmano.',
          '2. La libertà e la piena proprietà del bene.',
          '3. Raggiungere la soglia minima legale (il Nisab).',
          '4. Il trascorrere di un anno lunare completo (Hawl), eccetto per i raccolti e i minerali.',
        ],
      },
      {
        title: 'Beni soggetti alla Zakat e le loro aliquote',
        icon: '💰',
        items: [
          'Valute, oro e argento: il Nisab dell’oro è di 85 g di oro puro (o il suo equivalente monetario), quello dell’argento è di 595 g; l’aliquota dovuta è del 2,5 % dopo un anno lunare.',
          'Merci commerciali: valutate al prezzo di mercato alla fine dell’anno lunare con versamento del 2,5 %.',
          'Raccolti e frutti conservabili: il Nisab è di 5 wasq (~612 kg); l’aliquota è del 10 % se annaffiati naturalmente, e del 5 % se irrigati con sforzo o macchine.',
          'Greggi (cammelli, bovini, ovini al pascolo libero): soggetti alla Zakat secondo le soglie fissate dalla Sunna.',
        ],
      },
      {
        title: 'Le otto categorie di beneficiari della Zakat',
        icon: '🤝',
        items: [
          'Allah le ha fissate nella Sura At-Tawba [60]: «Le elemosine sono destinate solo ai poveri, agli indigenti, a coloro che vi lavorano, a coloro i cui cuori sono da guadagnare, all’affrancamento dei gioghi, agli indebitati, sulla via di Allah e al viaggiatore in difficoltà.»',
          'La Zakat può essere versata solo a queste otto categorie, e non è permesso darla agli ascendenti (genitori) o ai discendenti (figli) il cui mantenimento ci incombe.',
        ],
      },
      {
        title: 'La Zakat Al-Fitr e le sue regole',
        icon: '🌾',
        items: [
          'La Zakat Al-Fitr è obbligatoria per ogni musulmano (giovane o anziano, uomo o donna) che disponga di più del suo cibo del giorno e della notte dell’Aid.',
          'Importo: un Sa’ della derrata di base del paese (datteri, riso, grano..., ossia circa da 2,5 a 3 kg).',
          'Momento: viene versata prima della preghiera dell’Aid (permesso da 1 a 2 giorni prima) ed è vietato ritardarla dopo la preghiera senza scusa.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Il Libro della Zakat — Enciclopedia di Fiqh',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Riferimento completo sulle condizioni della Zakat, le soglie (Nisab), l’oro, il commercio e i beneficiari.',
        url: 'https://dorar.net/feqhia/2085',
      },
      {
        title: 'Regole della Zakat e suo calcolo',
        sourceName: 'IslamQA',
        description: 'Risposte precise per calcolare la Zakat sui risparmi, gli stipendi, l’oro e la Zakat Al-Fitr.',
        url: 'https://islamqa.info/ar/categories/topics/99',
      },
      {
        title: 'Gli aventi diritto alla Zakat',
        sourceName: 'IslamQA',
        description: 'Spiegazione delle otto categorie di beneficiari e delle regole di distribuzione.',
        url: 'https://islamqa.info/ar/categories/topics/101',
      },
      {
        title: 'Fatwa sulla Zakat',
        sourceName: 'IslamWeb',
        description: 'Fatwa complete sulla Zakat dei beni, del commercio, dei debiti e di Al-Fitr.',
        url: 'https://www.islamweb.net/ar/fatawa/1568/%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9',
      },
    ],
  },
  {
    id: 'sawm',
    numberLabel: '4° Pilastro',
    title: 'Il Digiuno (As-Sawm)',
    fullTitle: '4° Pilastro: Il digiuno del mese benedetto di Ramadan',
    icon: '🌙',
    summary: 'Adorare Allah astenendosi da tutto ciò che rompe il digiuno, dall’alba veritiera fino al tramonto del sole, con fede e speranza di ricompensa.',
    evidenceTitle: 'Prova dal Santo Corano e dalla Sunna',
    evidenceText:
      'Allah l’Altissimo dice: «O voi che credete! Vi è stato prescritto il digiuno come è stato prescritto a coloro che vi hanno preceduto, così raggiungerete la pietà» [Al-Baqara: 183], e il Profeta ﷺ ha detto: «Chi digiuna Ramadan con fede e speranza di ricompensa vedrà i suoi peccati passati perdonati» (Al-Bukhari e Muslim).',
    evidenceSource: 'Sura Al-Baqara: 183 • Sahih Al-Bukhari e Muslim',
    sections: [
      {
        title: 'Statuto del digiuno di Ramadan e sue condizioni',
        icon: '📜',
        items: [
          'Il digiuno di Ramadan è un obbligo individuale per ogni musulmano responsabile (pubere, dotato di ragione), capace, residente e senza impedimento legale.',
          'Per la donna è richiesta l’assenza di mestruazioni o di lochi; una volta purificata, recupera i giorni mancati.',
        ],
      },
      {
        title: 'I due pilastri fondamentali del digiuno',
        icon: '🌙',
        items: [
          '1. L’intenzione (An-Niyyah): deve essere formulata durante la notte prima dell’alba per il digiuno obbligatorio.',
          '2. L’astensione da tutto ciò che annulla il digiuno, dall’apparizione dell’alba veritiera (Fajr) fino al tramonto completo del sole (Maghrib).',
        ],
      },
      {
        title: 'Ciò che rompe il digiuno (Al-Mufattirat)',
        icon: '⚠️',
        items: [
          '1. Mangiare o bere deliberatamente (chi mangia o beve per dimenticanza prosegue il suo digiuno, che resta valido).',
          '2. I rapporti coniugali durante la giornata di Ramadan (che obbligano al recupero e all’espiazione maggiore).',
          '3. L’emissione volontaria di sperma (mentre la polluzione notturna involontaria non rompe il digiuno).',
          '4. Il vomito provocato volontariamente (a differenza del vomito involontario).',
          '5. Tutto ciò che fa le veci di cibo o bevanda, come le flebo nutritive e le trasfusioni.',
          '6. Il flusso delle mestruazioni o dei lochi, anche un istante prima del tramonto del sole.',
        ],
      },
      {
        title: 'Scuse che autorizzano la rottura, recupero e compensazione',
        icon: '🩺',
        items: [
          'Il malato che spera nella guarigione e il viaggiatore: è loro permesso rompere il digiuno e recuperano i giorni dopo Ramadan.',
          'La persona anziana incapace e il malato cronico incurabile: rompono il digiuno e nutrono un povero per ogni giorno mancato.',
          'La donna incinta o che allatta e teme per sé stessa o per il suo bambino: rompe il digiuno e recupera appena può.',
        ],
      },
      {
        title: 'Sunna e buone maniere del digiuno',
        icon: '🌟',
        items: [
          'Prendere il pasto del Suhur ritardandolo poco prima dell’alba, e rompere rapidamente il digiuno al tramonto del sole con datteri o acqua.',
          'Preservare la propria lingua dalle futilità e dalla maldicenza, moltiplicare la lettura del Corano, l’invocazione, l’elemosina, le preghiere di Tarawih e cercare la Notte del Destino.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Il Libro del Digiuno — Enciclopedia di Fiqh',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Dettaglio completo delle regole del digiuno, casi contemporanei, scuse, Notte del Destino e ritiro pio.',
        url: 'https://dorar.net/feqhia/2622',
      },
      {
        title: 'Regole del digiuno e fatwa di Ramadan',
        sourceName: 'IslamQA',
        description: 'Fatwa sul viaggiatore, il malato, le gocce, le iniezioni e le regole del digiuno.',
        url: 'https://islamqa.info/ar/categories/topics/108',
      },
      {
        title: 'Annullamenti del digiuno e recupero',
        sourceName: 'IslamQA',
        description: 'Spiegazione con prove di ciò che invalida o meno il digiuno.',
        url: 'https://islamqa.info/ar/categories/topics/115',
      },
      {
        title: 'Fatwa sul digiuno e Ramadan',
        sourceName: 'IslamWeb',
        description: 'Insieme di fatwa sul digiuno, il recupero, la Fidya e la Zakat Al-Fitr.',
        url: 'https://www.islamweb.net/ar/fatawa/1642/%D8%A7%D9%84%D8%B5%D9%8A%D8%A7%D9%85',
      },
    ],
  },
  {
    id: 'hajj',
    numberLabel: '5° Pilastro',
    title: 'Il Pellegrinaggio (Hajj)',
    fullTitle: '5° Pilastro: Il pellegrinaggio alla Casa Sacra per chi ne ha i mezzi',
    icon: '🕋',
    summary: 'Recarsi alla Casa Sacra di Allah alla Mecca per compiere i riti dell’Hajj durante i mesi determinati, per chi ne ha la capacità.',
    evidenceTitle: 'Prova dal Santo Corano e dalla Sunna',
    evidenceText:
      'Allah l’Altissimo dice: «Ed è un dovere verso Allah per le persone che ne hanno i mezzi, andare a compiere il pellegrinaggio della Casa» [Al-Imran: 97], e il Profeta ﷺ ha detto: «L’Hajj gradito non ha altra ricompensa che il Paradiso» (Al-Bukhari e Muslim).',
    evidenceSource: 'Sura Al-Imran: 97 • Sahih Al-Bukhari e Muslim',
    sections: [
      {
        title: 'Statuto dell’Hajj e condizioni di obbligo',
        icon: '📜',
        items: [
          'L’Hajj è obbligatorio una volta nella vita per ogni musulmano che ne abbia la capacità; oltre ciò, è supererogatorio.',
          'Cinque condizioni: l’Islam, la ragione, la pubertà, la libertà e la capacità (fisica, finanziaria e sicurezza del tragitto, più presenza di un Mahram per la donna).',
        ],
      },
      {
        title: 'Le tre forme di riti dell’Hajj (An-Nusuk)',
        icon: '🕋',
        items: [
          '1. At-Tamattu’ (la migliore per chi non porta un’offerta): entrare in Ihram per la Omra sola durante i mesi dell’Hajj, desacralizzarsi, poi entrare in Ihram per l’Hajj l’8 Dhul-Hijjah (con sacrificio di un animale).',
          '2. Al-Qiran: formulare l’intenzione per l’Hajj e la Omra insieme senza desacralizzarsi prima del giorno del Sacrificio (con offerta).',
          '3. Al-Ifrad: compiere l’Hajj da solo senza Omra, senza offerta obbligatoria.',
        ],
      },
      {
        title: 'I quattro pilastri dell’Hajj (senza i quali è invalido)',
        icon: '⭐',
        items: [
          '1. L’Ihram: l’intenzione di entrare nel rito sacro (con Talbiyah e abiti d’Ihram per l’uomo).',
          '2. La stazione ad ’Arafat: il pilastro maggiore dell’Hajj, dallo zenit del 9 Dhul-Hijjah fino all’alba del 10 («L’Hajj è ’Arafat»).',
          '3. Il Tawaf Al-Ifadah: sette giri intorno alla Santa Kaaba.',
          '4. Il Sa’y tra Safa e Marwa: sette percorsi che iniziano a Safa e finiscono a Marwa.',
        ],
      },
      {
        title: 'I sette obblighi dell’Hajj (compensati in caso di dimenticanza)',
        icon: '📋',
        items: [
          '1. Entrare in Ihram dal Miqat geografico designato.',
          '2. Restare ad ’Arafat fino al tramonto del sole per chi vi è arrivato di giorno.',
          '3. Trascorrere la notte a Muzdalifah la vigilia dell’Aid.',
          '4. Trascorrere le notti dei giorni di Tashriq a Mina.',
          '5. Lapidare le stele (Jamarat: la grande stele il giorno dell’Aid, poi le tre durante i giorni di Tashriq).',
          '6. Radersi la testa o accorciarsi i capelli (le donne accorciano di una falange).',
          '7. Compiere il Tawaf d’addio (Tawaf Al-Wada’) lasciando la Mecca (dispensato in caso di mestruazioni o lochi).',
        ],
      },
      {
        title: 'Divieti durante lo stato d’Ihram',
        icon: '🚫',
        items: [
          'Tagliare i capelli o le unghie, profumarsi dopo l’Ihram, indossare abiti cuciti attillati per l’uomo (la donna conserva i suoi abiti pudichi senza niqab né guanti).',
          'Coprirsi la testa per l’uomo, cacciare la selvaggina terrestre, concludere un matrimonio e avere rapporti coniugali.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Il Libro dell’Hajj — Enciclopedia di Fiqh',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Spiegazione dettagliata dei riti dell’Hajj e della Omra, Miqat, pilastri, obblighi e divieti.',
        url: 'https://dorar.net/feqhia/2873',
      },
      {
        title: 'Regole dell’Hajj, della Omra e dell’offerta',
        sourceName: 'IslamQA',
        description: 'Fatwa complete per i pellegrini sulla capacità, i riti, le stele e il Tawaf.',
        url: 'https://islamqa.info/ar/categories/topics/126',
      },
      {
        title: 'Descrizione dettagliata dell’Hajj e della Omra',
        sourceName: 'IslamQA',
        description: 'Guida pratica giorno per giorno dei riti del pellegrinaggio secondo la Sunna del Profeta ﷺ.',
        url: 'https://islamqa.info/ar/categories/topics/138',
      },
      {
        title: 'Fatwa sull’Hajj e la Omra',
        sourceName: 'IslamWeb',
        description: 'Raccolta di fatwa autenticate riguardanti i riti e gli errori frequenti dei pellegrini.',
        url: 'https://www.islamweb.net/ar/fatawa/1748/%D8%A7%D9%84%D8%AD%D8%AC-%D9%88%D8%A7%D9%84%D8%B9%D9%85%D8%B1%D8%A9',
      },
    ],
  },
];

export const PILLARS_HADITH_DE = {
  text: '«Der Islam ist auf fünf Säulen aufgebaut: zu bezeugen, dass es keine anbetungswürdige Gottheit außer Allah gibt und dass Muhammad der Gesandte Allahs ist, das Gebet zu verrichten, die Zakat zu entrichten, die Pilgerfahrt (Hajj) zu vollziehen und den Monat Ramadan zu fasten.»',
  source: 'Überliefert von Abdullah ibn Umar (möge Allah mit beiden zufrieden sein) — Einvernehmlich als authentisch anerkannt (Al-Bukhari und Muslim)',
};

export const ISLAM_PILLARS_DE: IslamPillar[] = [
  {
    id: 'shahadah',
    numberLabel: '1. Säule',
    title: 'Die Schahada',
    fullTitle: 'Bezeugen, dass es keine Gottheit außer Allah gibt und dass Muhammad Sein Gesandter ist ﷺ',
    icon: '☝️',
    summary: 'Der Schlüssel zum Eintritt in den Islam, das Fundament der Religion und die Essenz des reinen Monotheismus (Tawhid).',
    evidenceTitle: 'Beweis aus dem Heiligen Koran und der Sunna',
    evidenceText:
      'Allah, der Erhabene, sagt: «Allah bezeugt, dass es keine Gottheit außer Ihm gibt, und ebenso die Engel und diejenigen, die Wissen besitzen, Er, der die Gerechtigkeit aufrechterhält. Es gibt keine Gottheit außer Ihm, dem Mächtigen, dem Weisen!» [Al-Imran: 18], und Er sagt: «Wisse also, dass es in Wahrheit keine Gottheit außer Allah gibt» [Muhammad: 19].',
    evidenceSource: 'Sure Al-Imran: 18 • Sure Muhammad: 19',
    sections: [
      {
        title: 'Stellung der Schahada und ihr Platz im Islam',
        icon: '📜',
        items: [
          'Das doppelte Glaubensbekenntnis ist die erste und größte Säule des Islam; der Islam eines Menschen ist ohne es nicht gültig und keine Tat wird ohne es angenommen.',
          'Es ist das Fundament der Religion und des Tawhid. Wer es ausspricht, seine Bedeutung kennt und nach seinen Anforderungen handelt, tritt in den Islam ein.',
        ],
      },
      {
        title: 'Bedeutung von «La ilaha illa Allah» und seine zwei Säulen',
        icon: '✨',
        items: [
          'Bedeutung: Es gibt keine Gottheit, die in Wahrheit die Anbetung verdient, auf Erden wie im Himmel, außer Allah allein, ohne Teilhaber.',
          'Die Säule der Verneinung («La ilaha»): jede Gottheit und jede Anbetung gegenüber jedem anderen außer Allah (Götzen oder Geschöpfen) zu verneinen.',
          'Die Säule der Bejahung («illa Allah»): alle Formen der Anbetung (Anrufung, Gebet, Gelübde, Opfer, Vertrauen) ausschließlich Allah allein zu widmen.',
        ],
      },
      {
        title: 'Die sieben Bedingungen von «La ilaha illa Allah»',
        icon: '🔑',
        items: [
          '1. Das Wissen (Al-Ilm): seine Bedeutung zu kennen (Verneinung und Bejahung), im Gegensatz zur Unwissenheit.',
          '2. Die absolute Gewissheit (Al-Yaqin), im Gegensatz zum Zweifel.',
          '3. Die Annahme mit Herz und Zunge, im Gegensatz zur Ablehnung.',
          '4. Die Unterwerfung und der Gehorsam gegenüber dem, was es erfordert, im Gegensatz zum Unterlassen.',
          '5. Die Wahrhaftigkeit des Herzens, im Gegensatz zur Heuchelei und Lüge.',
          '6. Die ausschließliche Aufrichtigkeit für Allah, im Gegensatz zum Polytheismus und zur Zurschaustellung.',
          '7. Die Liebe zu diesem Wort und zu seinen Anhängern, im Gegensatz zum Hass.',
        ],
      },
      {
        title: 'Bedeutung von «Muhammadun Rasulu-llah ﷺ» und seine Folgen',
        icon: '🌿',
        items: [
          '1. Wahrhaftig an alles zu glauben, was er ﷺ von Allah und vom Verborgenen berichtet hat.',
          '2. Ihm ﷺ in seinen verpflichtenden und empfohlenen Geboten zu gehorchen.',
          '3. Sich von allem fernzuhalten, was er verboten und missbilligt hat.',
          '4. Allah nur gemäß seiner Gesetzgebung ﷺ anzubeten, ohne religiöse Neuerung.',
        ],
      },
      {
        title: 'Was die Schahada bewahrt und was sie aufhebt',
        icon: '🛡️',
        items: [
          'Sie wird bewahrt durch die Verwirklichung des reinen Tawhid, den ausschließlichen Gottesdienst für Allah und das Folgen der Sunna des Propheten ﷺ.',
          'Sie wird aufgehoben durch den großen Polytheismus (Schirk), die Ablehnung einer notwendigerweise bekannten religiösen Vorschrift oder die Verspottung Allahs, Seiner Verse oder Seines Gesandten ﷺ.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Enzyklopädie der Glaubenslehre — Tawhid und Schahada',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Authentifizierte wissenschaftliche Enzyklopädie über die islamische Glaubenslehre, den Glauben und den Tawhid.',
        url: 'https://dorar.net/aqeeda',
      },
      {
        title: 'Regeln des Tawhid und des Glaubensbekenntnisses',
        sourceName: 'IslamQA',
        description: 'Begründete Antworten zur Bedeutung von La ilaha illa Allah, seinen Bedingungen und seinen Folgen.',
        url: 'https://islamqa.info/ar/categories/topics/15',
      },
      {
        title: 'Grundlagen des islamischen Glaubens',
        sourceName: 'IslamQA',
        description: 'Rechtliche Fatwas zu den Grundlagen der Glaubenslehre und dem, was den Glauben aufhebt.',
        url: 'https://islamqa.info/ar/categories/topics/3',
      },
      {
        title: 'Fatwas zur Glaubenslehre und zum Monotheismus',
        sourceName: 'IslamWeb',
        description: 'Umfassende Sammlung authentifizierter Fatwas zum Glauben und zur Schahada.',
        url: 'https://www.islamweb.net/ar/fatawa/4/%D8%A7%D9%84%D8%B9%D9%82%D9%8A%D8%AF%D8%A9-%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A%D8%A9',
      },
    ],
  },
  {
    id: 'salah',
    numberLabel: '2. Säule',
    title: 'Das Gebet (As-Salat)',
    fullTitle: '2. Säule: Die fünf täglichen Pflichtgebete verrichten',
    icon: '🕌',
    summary: 'Die zentrale Säule des Islam nach der Schahada und die erste Tat, über die der Diener gerichtet wird.',
    evidenceTitle: 'Beweis aus dem Heiligen Koran und der Sunna',
    evidenceText:
      'Allah, der Erhabene, sagt: «Haltet die Gebete ein und besonders das mittlere Gebet; und steht demütig vor Allah» [Al-Baqara: 238], und Er sagt: «Das Gebet bleibt für die Gläubigen eine Vorschrift zu bestimmten Zeiten» [An-Nisa: 103].',
    evidenceSource: 'Sure Al-Baqara: 238 • Sure An-Nisa: 103',
    sections: [
      {
        title: 'Stellung des Gebets und sein Platz in der Scharia',
        icon: '📜',
        items: [
          'Das Gebet ist eine individuelle Pflicht für jeden mündigen und vernünftigen Muslim: fünf Gebete am Tag und in der Nacht — Fajr (2 Rak’at), Dhuhr (4), Asr (4), Maghrib (3) und Isha (4).',
          'Es ist die Säule der Religion und die direkte Verbindung zwischen dem Diener und seinem Herrn; es entfällt nicht, solange die Vernunft vorhanden ist (der Kranke betet stehend, sitzend oder liegend nach seiner Fähigkeit).',
        ],
      },
      {
        title: 'Bedingungen für die Gültigkeit des Gebets (vor Beginn)',
        icon: '💧',
        items: [
          '1. Der Islam, die Vernunft und das Alter der Unterscheidung.',
          '2. Der Eintritt der gesetzlichen Gebetszeit.',
          '3. Die Reinigung von der großen und kleinen rituellen Unreinheit (Waschung, rituelles Bad oder Tayammum bei Entschuldigung).',
          '4. Die Sauberkeit des Körpers, der Kleidung und des Gebetsortes.',
          '5. Die ’Awra (Scham) zu bedecken und sich zur Qibla (der Heiligen Kaaba) auszurichten.',
          '6. Die Absicht im Herzen zur Bestimmung des verrichteten Gebets.',
        ],
      },
      {
        title: 'Säulen des Gebets (unverzichtbar auch bei Vergessen)',
        icon: '🕌',
        items: [
          'Im Pflichtgebet nach Möglichkeit zu stehen, der Eintritts-Takbir («Allahu Akbar») und die Rezitation von Al-Fatiha in jeder Rak’a.',
          'Die Verbeugung (Ruku’), das Aufrichten zum Stehen, die Niederwerfung (Sujud) auf die sieben Glieder, das Aufstehen und das Sitzen zwischen den zwei Niederwerfungen.',
          'Die Ruhe (Tuma’ninah) in jeder Säule, die Reihenfolge unter ihnen, der letzte Taschahhud und sein Sitzen, das Gebet für den Propheten ﷺ und die zwei abschließenden Friedensgrüße.',
        ],
      },
      {
        title: 'Pflichten des Gebets und was es aufhebt',
        icon: '⚖️',
        items: [
          'Pflichten (bei Unachtsamkeit durch die Niederwerfung des Vergessens ausgeglichen): die Übergangs-Takbire, «Subhana Rabbiyal-Azim» im Ruku’, «Sami’allahu liman hamidah, Rabbana wa lakal-hamd», «Subhana Rabbiyal-A’la» im Sujud, «Rabbi ghfir li» zwischen den zwei Niederwerfungen und der erste Taschahhud.',
          'Aufhebungen: eine Säule oder Bedingung absichtlich zu unterlassen, absichtlich außerhalb des Gebetsbedarfs zu sprechen, absichtlich zu essen oder zu trinken, laut zu lachen, die Waschung zu brechen oder unnötige Bewegungen zu vervielfachen.',
        ],
      },
      {
        title: 'Gemeinschaftsgebet, Freitagsgebet und Erleichterungen',
        icon: '🤲',
        items: [
          'Das Gemeinschaftsgebet in der Moschee ist für fähige Männer verpflichtend und übertrifft das Einzelgebet um siebenundzwanzig Stufen.',
          'Das Freitagsgebet (Jumu’ah) ist für jeden ansässigen muslimischen Mann ohne gültige Entschuldigung verpflichtend.',
          'Der Reisende hat das Recht, die Gebete mit 4 Rak’at auf 2 zu verkürzen und Dhuhr/Asr sowie Maghrib/Isha auf Reisen, bei Krankheit oder starkem Regen zusammenzulegen.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Das Buch des Gebets — Fiqh-Enzyklopädie',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Umfassendes Detail der Gebetsregeln, Bedingungen, Säulen, Pflichten und Niederwerfung des Vergessens.',
        url: 'https://dorar.net/feqhia/669',
      },
      {
        title: 'Regeln und Fatwas zum Gebet',
        sourceName: 'IslamQA',
        description: 'Detaillierte Antworten zu den Gebetsbedingungen, Aufhebungen und dem Freitag.',
        url: 'https://islamqa.info/ar/categories/topics/71',
      },
      {
        title: 'Die Beschreibung des Gebets des Propheten ﷺ',
        sourceName: 'IslamQA',
        description: 'Schrittweise Erklärung, wie das Gebet gemäß der Sunna verrichtet wird.',
        url: 'https://islamqa.info/ar/categories/topics/98',
      },
      {
        title: 'Fatwas zum Gebet und seinen Regeln',
        sourceName: 'IslamWeb',
        description: 'Portal der Fatwas zur Verkürzung, Zusammenlegung der Gebete und zum Gebet des Kranken.',
        url: 'https://www.islamweb.net/ar/fatawa/1324/%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9',
      },
    ],
  },
  {
    id: 'zakah',
    numberLabel: '3. Säule',
    title: 'Die Zakat',
    fullTitle: '3. Säule: Die verpflichtende gesetzliche Abgabe (Zakat) entrichten',
    icon: '🪙',
    summary: 'Eine finanzielle Pflicht, die Vermögen und Seelen reinigt und die Solidarität mit den Bedürftigen unterstützt.',
    evidenceTitle: 'Beweis aus dem Heiligen Koran und der Sunna',
    evidenceText:
      'Allah, der Erhabene, sagt: «Und verrichtet das Gebet und entrichtet die Zakat. Und alles Gute, das ihr für euch selbst tut, werdet ihr bei Allah wiederfinden» [Al-Baqara: 110], und Er sagt: «Nimm von ihrem Vermögen eine Spende (Sadaqa), mit der du sie reinigst und segnest» [At-Tawba: 103].',
    evidenceSource: 'Sure Al-Baqara: 110 • Sure At-Tawba: 103',
    sections: [
      {
        title: 'Stellung der Zakat und Bedingungen ihrer Verpflichtung',
        icon: '📜',
        items: [
          'Die Zakat ist eine große Pflicht und eine wesentliche, im Koran mit dem Gebet verbundene Säule, sobald ihre Bedingungen erfüllt sind.',
          '1. Der Islam: Sie ist für den Nichtmuslim nicht verpflichtend.',
          '2. Die Freiheit und das volle Eigentum am Vermögen.',
          '3. Das Erreichen der gesetzlichen Mindestschwelle (des Nisab).',
          '4. Der Ablauf eines vollständigen Mondjahres (Hawl), außer bei Ernten und Mineralien.',
        ],
      },
      {
        title: 'Der Zakat unterliegendes Vermögen und seine Sätze',
        icon: '💰',
        items: [
          'Währungen, Gold und Silber: Der Nisab des Goldes beträgt 85 g reines Gold (oder sein Geldäquivalent), der des Silbers 595 g; der geschuldete Satz beträgt 2,5 % nach einem Mondjahr.',
          'Handelswaren: zum Marktpreis am Ende des Mondjahres bewertet, mit Entrichtung von 2,5 %.',
          'Ernten und lagerfähige Früchte: Der Nisab beträgt 5 Wasq (~612 kg); der Satz beträgt 10 % bei natürlicher Bewässerung und 5 % bei Bewässerung mit Mühe oder Maschinen.',
          'Herdentiere (Kamele, Rinder, Schafe auf freier Weide): unterliegen der Zakat nach den von der Sunna festgelegten Schwellen.',
        ],
      },
      {
        title: 'Die acht Kategorien der Zakat-Empfänger',
        icon: '🤝',
        items: [
          'Allah hat sie in der Sure At-Tawba [60] festgelegt: «Die Spenden sind nur für die Armen, die Bedürftigen, diejenigen, die damit arbeiten, diejenigen, deren Herzen zu gewinnen sind, zur Befreiung von Jochs, für die Verschuldeten, auf dem Weg Allahs und für den Reisenden in Not bestimmt.»',
          'Die Zakat darf nur an diese acht Kategorien gezahlt werden, und es ist nicht erlaubt, sie den Vorfahren (Eltern) oder Nachkommen (Kindern) zu geben, deren Unterhalt uns obliegt.',
        ],
      },
      {
        title: 'Die Zakat Al-Fitr und ihre Regeln',
        icon: '🌾',
        items: [
          'Die Zakat Al-Fitr ist für jeden Muslim (jung oder alt, Mann oder Frau) verpflichtend, der mehr als seine Nahrung für den Tag und die Nacht des Aid besitzt.',
          'Betrag: ein Sa’ des Grundnahrungsmittels des Landes (Datteln, Reis, Weizen..., also etwa 2,5 bis 3 kg).',
          'Zeitpunkt: Sie wird vor dem Aid-Gebet entrichtet (1 bis 2 Tage vorher erlaubt), und es ist verboten, sie ohne Entschuldigung nach dem Gebet zu verzögern.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Das Buch der Zakat — Fiqh-Enzyklopädie',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Umfassende Referenz zu den Bedingungen der Zakat, den Schwellen (Nisab), Gold, Handel und Empfängern.',
        url: 'https://dorar.net/feqhia/2085',
      },
      {
        title: 'Regeln der Zakat und ihre Berechnung',
        sourceName: 'IslamQA',
        description: 'Genaue Antworten zur Berechnung der Zakat auf Ersparnisse, Gehälter, Gold und die Zakat Al-Fitr.',
        url: 'https://islamqa.info/ar/categories/topics/99',
      },
      {
        title: 'Die Anspruchsberechtigten der Zakat',
        sourceName: 'IslamQA',
        description: 'Erklärung der acht Empfängerkategorien und der Verteilungsregeln.',
        url: 'https://islamqa.info/ar/categories/topics/101',
      },
      {
        title: 'Fatwas zur Zakat',
        sourceName: 'IslamWeb',
        description: 'Umfassende Fatwas zur Zakat auf Vermögen, Handel, Schulden und Al-Fitr.',
        url: 'https://www.islamweb.net/ar/fatawa/1568/%D8%A7%D9%84%D8%B2%D9%83%D8%A7%D8%A9',
      },
    ],
  },
  {
    id: 'sawm',
    numberLabel: '4. Säule',
    title: 'Das Fasten (As-Sawm)',
    fullTitle: '4. Säule: Das Fasten des gesegneten Monats Ramadan',
    icon: '🌙',
    summary: 'Allah anzubeten, indem man sich von allem enthält, was das Fasten bricht, von der wahren Morgendämmerung bis zum Sonnenuntergang, mit Glauben und Hoffnung auf Belohnung.',
    evidenceTitle: 'Beweis aus dem Heiligen Koran und der Sunna',
    evidenceText:
      'Allah, der Erhabene, sagt: «O ihr, die ihr glaubt! Euch ist das Fasten vorgeschrieben, wie es denen vor euch vorgeschrieben war, auf dass ihr gottesfürchtig werdet» [Al-Baqara: 183], und der Prophet ﷺ sagte: «Wer Ramadan mit Glauben und Hoffnung auf Belohnung fastet, dem werden seine vergangenen Sünden vergeben» (Al-Bukhari und Muslim).',
    evidenceSource: 'Sure Al-Baqara: 183 • Sahih Al-Bukhari und Muslim',
    sections: [
      {
        title: 'Stellung des Ramadan-Fastens und seine Bedingungen',
        icon: '📜',
        items: [
          'Das Fasten des Ramadan ist eine individuelle Pflicht für jeden verantwortlichen Muslim (mündig, vernünftig), der fähig und ansässig ist und kein gesetzliches Hindernis hat.',
          'Für die Frau ist das Fehlen von Menstruation oder Wochenfluss erforderlich; sobald sie rein ist, holt sie die versäumten Tage nach.',
        ],
      },
      {
        title: 'Die zwei grundlegenden Säulen des Fastens',
        icon: '🌙',
        items: [
          '1. Die Absicht (An-Niyyah): Sie muss für das Pflichtfasten während der Nacht vor der Morgendämmerung gefasst werden.',
          '2. Die Enthaltung von allem, was das Fasten aufhebt, vom Erscheinen der wahren Morgendämmerung (Fajr) bis zum vollständigen Sonnenuntergang (Maghrib).',
        ],
      },
      {
        title: 'Was das Fasten bricht (Al-Mufattirat)',
        icon: '⚠️',
        items: [
          '1. Absichtlich zu essen oder zu trinken (wer aus Vergesslichkeit isst oder trinkt, setzt sein Fasten fort, das gültig bleibt).',
          '2. Der eheliche Verkehr während des Ramadan-Tages (der das Nachholen und die große Sühne verpflichtet).',
          '3. Der absichtliche Samenerguss (während der unwillkürliche nächtliche Erguss das Fasten nicht bricht).',
          '4. Das absichtlich herbeigeführte Erbrechen (im Gegensatz zum unwillkürlichen Erbrechen).',
          '5. Alles, was an die Stelle von Nahrung oder Getränk tritt, wie nährende Infusionen und Transfusionen.',
          '6. Der Fluss der Menstruation oder des Wochenflusses, selbst einen Augenblick vor Sonnenuntergang.',
        ],
      },
      {
        title: 'Entschuldigungen, die das Brechen erlauben, Nachholen und Ausgleich',
        icon: '🩺',
        items: [
          'Der Kranke, der auf Heilung hofft, und der Reisende: Ihnen ist es erlaubt, das Fasten zu brechen, und sie holen die Tage nach Ramadan nach.',
          'Die unfähige alte Person und der unheilbar chronisch Kranke: Sie brechen das Fasten und speisen für jeden versäumten Tag einen Armen.',
          'Die schwangere oder stillende Frau, die um sich selbst oder ihr Kind fürchtet: Sie bricht das Fasten und holt es nach, sobald sie kann.',
        ],
      },
      {
        title: 'Sunna und gute Manieren des Fastens',
        icon: '🌟',
        items: [
          'Die Suhur-Mahlzeit kurz vor der Morgendämmerung zu sich zu nehmen und das Fasten bei Sonnenuntergang rasch mit Datteln oder Wasser zu brechen.',
          'Die Zunge vor Nichtigkeiten und übler Nachrede zu bewahren, die Koranlesung, Anrufung, Spende und Tarawih-Gebete zu vermehren und die Nacht der Bestimmung zu suchen.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Das Buch des Fastens — Fiqh-Enzyklopädie',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Umfassendes Detail der Fastenregeln, zeitgenössischer Fälle, Entschuldigungen, Nacht der Bestimmung und frommen Rückzugs.',
        url: 'https://dorar.net/feqhia/2622',
      },
      {
        title: 'Regeln des Fastens und Ramadan-Fatwas',
        sourceName: 'IslamQA',
        description: 'Fatwas zum Reisenden, Kranken, zu Tropfen, Injektionen und Fastenregeln.',
        url: 'https://islamqa.info/ar/categories/topics/108',
      },
      {
        title: 'Aufhebungen des Fastens und Nachholen',
        sourceName: 'IslamQA',
        description: 'Erklärung mit Beweisen, was das Fasten ungültig macht oder nicht.',
        url: 'https://islamqa.info/ar/categories/topics/115',
      },
      {
        title: 'Fatwas zum Fasten und Ramadan',
        sourceName: 'IslamWeb',
        description: 'Sammlung von Fatwas zum Fasten, Nachholen, zur Fidya und Zakat Al-Fitr.',
        url: 'https://www.islamweb.net/ar/fatawa/1642/%D8%A7%D9%84%D8%B5%D9%8A%D8%A7%D9%85',
      },
    ],
  },
  {
    id: 'hajj',
    numberLabel: '5. Säule',
    title: 'Die Pilgerfahrt (Hajj)',
    fullTitle: '5. Säule: Die Pilgerfahrt zum Heiligen Haus für den, der die Mittel dazu hat',
    icon: '🕋',
    summary: 'Sich zum Heiligen Haus Allahs in Mekka zu begeben, um die Riten des Hajj während der bestimmten Monate zu vollziehen, für den, der die Fähigkeit dazu hat.',
    evidenceTitle: 'Beweis aus dem Heiligen Koran und der Sunna',
    evidenceText:
      'Allah, der Erhabene, sagt: «Und es ist eine Pflicht gegenüber Allah für die Menschen, die die Mittel dazu haben, die Pilgerfahrt zum Haus zu vollziehen» [Al-Imran: 97], und der Prophet ﷺ sagte: «Der angenommene Hajj hat keine andere Belohnung als das Paradies» (Al-Bukhari und Muslim).',
    evidenceSource: 'Sure Al-Imran: 97 • Sahih Al-Bukhari und Muslim',
    sections: [
      {
        title: 'Stellung des Hajj und Bedingungen seiner Verpflichtung',
        icon: '📜',
        items: [
          'Der Hajj ist einmal im Leben für jeden Muslim verpflichtend, der die Fähigkeit dazu hat; darüber hinaus ist er freiwillig.',
          'Fünf Bedingungen: der Islam, die Vernunft, die Mündigkeit, die Freiheit und die Fähigkeit (körperlich, finanziell und Sicherheit des Weges, dazu Anwesenheit eines Mahram für die Frau).',
        ],
      },
      {
        title: 'Die drei Formen der Hajj-Riten (An-Nusuk)',
        icon: '🕋',
        items: [
          '1. At-Tamattu’ (die beste für den, der kein Opfer bringt): während der Hajj-Monate in den Ihram nur für die Umra einzutreten, sich zu entsakralisieren und dann am 8. Dhul-Hijjah in den Ihram für den Hajj einzutreten (mit Opfertier).',
          '2. Al-Qiran: die Absicht für Hajj und Umra zusammen zu fassen, ohne sich vor dem Opfertage zu entsakralisieren (mit Opfer).',
          '3. Al-Ifrad: den Hajj allein ohne Umra zu vollziehen, ohne verpflichtendes Opfer.',
        ],
      },
      {
        title: 'Die vier Säulen des Hajj (ohne die er ungültig ist)',
        icon: '⭐',
        items: [
          '1. Der Ihram: die Absicht, in den heiligen Ritus einzutreten (mit Talbiyah und Ihram-Kleidung für den Mann).',
          '2. Das Stehen in ’Arafat: die größte Säule des Hajj, vom Zenit des 9. Dhul-Hijjah bis zur Morgendämmerung des 10. («Der Hajj ist ’Arafat»).',
          '3. Der Tawaf Al-Ifadah: sieben Umrundungen um die Heilige Kaaba.',
          '4. Der Sa’y zwischen Safa und Marwa: sieben Strecken, die bei Safa beginnen und bei Marwa enden.',
        ],
      },
      {
        title: 'Die sieben Pflichten des Hajj (bei Vergessen ausgeglichen)',
        icon: '📋',
        items: [
          '1. Vom bezeichneten geographischen Miqat in den Ihram einzutreten.',
          '2. Bis zum Sonnenuntergang in ’Arafat zu bleiben für den, der tagsüber dort angekommen ist.',
          '3. Die Nacht in Muzdalifah am Vorabend des Aid zu verbringen.',
          '4. Die Nächte der Taschriq-Tage in Mina zu verbringen.',
          '5. Die Steinigung der Säulen (Dschamarat: die große Säule am Aid-Tag, dann die drei während der Taschriq-Tage).',
          '6. Den Kopf zu rasieren oder die Haare zu kürzen (Frauen kürzen um ein Fingerglied).',
          '7. Den Abschieds-Tawaf (Tawaf Al-Wada’) beim Verlassen Mekkas zu vollziehen (bei Menstruation oder Wochenfluss erlassen).',
        ],
      },
      {
        title: 'Verbote während des Ihram-Zustands',
        icon: '🚫',
        items: [
          'Haare oder Nägel zu schneiden, sich nach dem Ihram zu parfümieren, eng anliegende genähte Kleidung für den Mann zu tragen (die Frau behält ihre sittsame Kleidung ohne Niqab und Handschuhe).',
          'Den Kopf für den Mann zu bedecken, Landwild zu jagen, eine Ehe zu schließen und ehelichen Verkehr zu haben.',
        ],
      },
    ],
    trustedLinks: [
      {
        title: 'Das Buch des Hajj — Fiqh-Enzyklopädie',
        sourceName: 'Ad-Dorar As-Saniyyah',
        description: 'Detaillierte Erklärung der Riten von Hajj und Umra, Miqats, Säulen, Pflichten und Verbote.',
        url: 'https://dorar.net/feqhia/2873',
      },
      {
        title: 'Regeln von Hajj, Umra und Opfer',
        sourceName: 'IslamQA',
        description: 'Umfassende Fatwas für Pilger zu Fähigkeit, Riten, Säulen und Tawaf.',
        url: 'https://islamqa.info/ar/categories/topics/126',
      },
      {
        title: 'Detaillierte Beschreibung von Hajj und Umra',
        sourceName: 'IslamQA',
        description: 'Praktischer Leitfaden Tag für Tag zu den Pilgerfahrtsriten gemäß der Sunna des Propheten ﷺ.',
        url: 'https://islamqa.info/ar/categories/topics/138',
      },
      {
        title: 'Fatwas zu Hajj und Umra',
        sourceName: 'IslamWeb',
        description: 'Sammlung authentifizierter Fatwas zu den Riten und häufigen Fehlern der Pilger.',
        url: 'https://www.islamweb.net/ar/fatawa/1748/%D8%A7%D9%84%D8%AD%D8%AC-%D9%88%D8%A7%D9%84%D8%B9%D9%85%D8%B1%D8%A9',
      },
    ],
  },
];

export function getLocalizedPillarsHadith(lang: SupportedLanguage) {
  if (lang === 'fr') return PILLARS_HADITH_FR;
  if (lang === 'it') return PILLARS_HADITH_IT;
  if (lang === 'de') return PILLARS_HADITH_DE;
  return PILLARS_HADITH;
}

export function getLocalizedIslamPillars(lang: SupportedLanguage): IslamPillar[] {
  if (lang === 'fr') return ISLAM_PILLARS_FR;
  if (lang === 'it') return ISLAM_PILLARS_IT;
  if (lang === 'de') return ISLAM_PILLARS_DE;
  return ISLAM_PILLARS;
}
