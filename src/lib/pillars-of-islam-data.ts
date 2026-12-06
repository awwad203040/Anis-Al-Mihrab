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

export function getLocalizedPillarsHadith(lang: SupportedLanguage) {
  return lang === 'fr' ? PILLARS_HADITH_FR : PILLARS_HADITH;
}

export function getLocalizedIslamPillars(lang: SupportedLanguage): IslamPillar[] {
  return lang === 'fr' ? ISLAM_PILLARS_FR : ISLAM_PILLARS;
}
