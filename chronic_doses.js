/* BATCH 1 (chronic drugs) added dose rules - pending doctor review.
   Source: US FDA labels via openFDA, UK SmPC (emc), BNF - checked 2026-12-05.
   Adults only; starting dose shown; same review badge as extra_doses.js. */
(function (D) {
  const NOTE = "جرعة مضافة وتحتاج مراجعة صيدلي أو طبيب. ";
  const base = {
    mg_per_kg_dose: null, doses_per_day: 1, frequency_ar: "مرة واحدة يوميًا", unit: "mg", max_single: null,
    max_daily: null, max_daily_per_kg: null, min_single: null, min_age_months: 216,
    min_weight_kg: 0, adult_dose: null, adult_doses_per_day: 1, adult_max_daily: null,
    age_bands: [], weight_bands: [], conc_mg_ml: null, forms: ["SOLID"], route_keywords: [],
    high_alert: false, no_auto: false, adult_only: true, added: true
  };
  const add = (key, o) => { D.doseRules[key] = [Object.assign({ ingredient: key }, base, o)]; };
// --- Diabetes (batch 1) ---
const q2=(k)=>"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22"+k+"%22&limit=1";
add("PIOGLITAZONE",{adult_dose:15,max_single:45,max_daily:45,adult_max_daily:45,
 notes_ar:NOTE+"البداية 15 إلى 30 ملغ مرة يوميًاا (15 ملغ عند هبوط القلب الاحتقاني)، وتُزاد تدريجيًا بحد أقصى 45 ملغ. قد يسبب احتباس سوائل وزيادة وزن.",source:q2("PIOGLITAZONE")});
add("GLICLAZIDE",{adult_dose:30,max_single:120,max_daily:120,adult_max_daily:120,
 notes_ar:NOTE+"معدّل الإطلاق (MR): 30 إلى 120 ملغ مع الفطور مرة يوميًاا. الأقراص العادية: 80 ملغ مرة أو مرتين يوميًاا بحد أقصى 320 ملغ. انتبه لهبوط السكر.",source:"https://bnf.nice.org.uk/drugs/Gliclazide/"});
add("GLIBENCLAMIDE",{adult_dose:5,max_single:10,max_daily:20,adult_max_daily:20,
 notes_ar:NOTE+"البداية 2.5 إلى 5 ملغ مع الفطور (2.5 ملغ لكبار السن وضعف الكلى)، بحد أقصى 20 ملغ يوميًاا. خطر هبوط السكر أعلى من غيره.",source:q2("GLYBURIDE")});
add("SITAGLIPTIN",{adult_dose:100,max_single:100,max_daily:100,adult_max_daily:100,
 notes_ar:NOTE+"100 ملغ مرة يوميًاا؛ تُخفض إلى 50 ملغ ثم 25 ملغ حسب شدة القصور الكلوي.",source:"https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22JANUVIA%22&limit=1"});
add("VILDAGLIPTIN",{adult_dose:50,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:50,max_daily:100,adult_doses_per_day:2,adult_max_daily:100,
 notes_ar:NOTE+"50 ملغ مرتين يوميًاا؛ ومع السلفونيليوريا تكفي 50 ملغ صباحًا. 50 ملغ مرة يوميًاا عند القصور الكلوي المتوسط أو الشديد.",source:"https://www.medicines.org.uk/emc/product/6225/smpc"});
add("LINAGLIPTIN",{adult_dose:5,max_single:5,max_daily:5,adult_max_daily:5,
 notes_ar:NOTE+"5 ملغ مرة يوميًاا، ولا يحتاج تعديلًا كلويًا.",source:"https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22TRADJENTA%22&limit=1"});
add("ALOGLIPTIN",{adult_dose:25,max_single:25,max_daily:25,adult_max_daily:25,
 notes_ar:NOTE+"25 ملغ مرة يوميًاا؛ تُخفض إلى 12.5 ثم 6.25 ملغ حسب القصور الكلوي.",source:q2("ALOGLIPTIN")});
add("EMPAGLIFLOZIN",{adult_dose:10,max_single:25,max_daily:25,adult_max_daily:25,
 notes_ar:NOTE+"10 ملغ صباحًا ويمكن رفعها إلى 25 ملغ. للقلب والكلى تكفي 10 ملغ. أوقفه 3 أيام قبل الجراحة أو الصيام الطويل.",source:"https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22JARDIANCE%22&limit=1"});
add("REPAGLINIDE",{adult_dose:1,doses_per_day:3,frequency_ar:"ثلاث مرات يوميًاا قبل الوجبات",max_single:4,max_daily:16,adult_doses_per_day:3,adult_max_daily:16,
 notes_ar:NOTE+"0.5 إلى 2 ملغ قبل كل وجبة مباشرة (بحد 4 ملغ للوجبة). إن فاتت الوجبة تُترك الجرعة.",source:q2("REPAGLINIDE")});
// --- Insulins: high alert, dose is individual, never auto-calculated ---
const INS={no_auto:true,high_alert:true,forms:["LIQUID","SOLID"],source:q2("INSULIN GLARGINE"),
 notes_ar:NOTE+"الأنسولين دواء عالي الخطورة؛ الجرعة بالوحدات وتُحدد فرديًا بواسطة الطبيب مع مراقبة السكر. لا تُحسب آليًا."};
["INSULIN_GLARGINE","INSULIN_DETEMIR","INSULIN_DEGLUDEC","INSULIN_LISPRO","INSULIN_ASPART","INSU_ASPART","INSULIN_GLULISINE","INSULIN_NEUTRAL","INSULIN_ISOPHANE","INSULIN_NPH","INSULIN_PROTAMI","INSU_ASPART_PROTAM"].forEach(k=>add(k,Object.assign({},INS)));
// --- Cardiovascular (batch 1) ---
add("IRBESARTAN",{adult_dose:150,max_single:300,max_daily:300,adult_max_daily:300,notes_ar:NOTE+"يبدأ 150 ملغ مرة يوميًاا ويُرفع إلى 300؛ ولاعتلال الكلية السكري 300 ملغ يوميًاا.",source:q2("IRBESARTAN")});
add("CANDESARTAN",{adult_dose:16,max_single:32,max_daily:32,adult_max_daily:32,notes_ar:NOTE+"للضغط: يبدأ 16 ملغ مرة يوميًاا (8 إلى 32). ولهبوط القلب: يبدأ 4 إلى 8 ويُضاعف تدريجيًا نحو 32.",source:q2("CANDESARTAN")});
add("TELMISARTAN",{adult_dose:40,max_single:80,max_daily:80,adult_max_daily:80,notes_ar:NOTE+"40 إلى 80 ملغ مرة يوميًاا.",source:q2("TELMISARTAN")});
add("OLMESARTAN",{adult_dose:20,max_single:40,max_daily:40,adult_max_daily:40,notes_ar:NOTE+"يبدأ 20 ملغ مرة يوميًاا ويُرفع إلى 40 عند الحاجة.",source:q2("OLMESARTAN")});
add("AZILSARTAN",{adult_dose:80,max_single:80,max_daily:80,adult_max_daily:80,notes_ar:NOTE+"الموصى 80 ملغ مرة يوميًاا؛ يُنظر بالبدء بـ 40 ملغ عند من يتناول مدرات بجرعات عالية.",source:q2("AZILSARTAN")});
add("RAMIPRIL",{adult_dose:5,max_single:20,max_daily:20,adult_max_daily:20,notes_ar:NOTE+"للضغط: يبدأ 2.5 ملغ مرة يوميًاا، والمعتاد 2.5 إلى 20 ملغ يوميًاا جرعة واحدة أو مقسمة.",source:q2("RAMIPRIL")});
add("PERINDOPRIL",{adult_dose:4,max_single:16,max_daily:16,adult_max_daily:16,notes_ar:NOTE+"للضغط: يبدأ 4 ملغ صباحًا ويُرفع تدريجيًا (الشائع 4 إلى 8). كبار السن والقصور الكلوي يبدأون أقل.",source:q2("PERINDOPRIL")});
add("NIFEDIPINE",{adult_dose:30,max_single:120,max_daily:120,adult_max_daily:120,notes_ar:NOTE+"للمستحضر ممتد الإطلاق فقط: 30 إلى 60 ملغ مرة يوميًاا بحد 120، وتُبلع كاملة دون كسر. لا يصلح للحمل المباشر تحت اللسان.",source:q2("NIFEDIPINE")});
add("LERCANIDIPINE",{adult_dose:10,max_single:20,max_daily:20,adult_max_daily:20,notes_ar:NOTE+"10 ملغ صباحًا قبل الأكل بربع ساعة؛ يمكن رفعها إلى 20 ملغ بعد أسبوعين.",source:"https://www.medicines.org.uk/emc/product/9878/smpc"});
add("CARVEDILOL",{adult_dose:6.25,doses_per_day:2,frequency_ar:"مرتين يوميًاا مع الطعام",max_single:50,max_daily:100,adult_doses_per_day:2,adult_max_daily:100,notes_ar:NOTE+"لهبوط القلب: يبدأ 3.125 ملغ مرتين يوميًاا ويُضاعف كل أسبوعين نحو 25 مرتين (50 مرتين إن تجاوز الوزن 85 كغ). للضغط: 12.5 ثم 25 ملغ يوميًاا.",source:q2("CARVEDILOL")});
add("NEBIVOLOL",{adult_dose:5,max_single:40,max_daily:40,adult_max_daily:40,notes_ar:NOTE+"للضغط: يبدأ 5 ملغ مرة يوميًاا ويُرفع كل أسبوعين بحد 40. كبار السن يبدأون 2.5.",source:q2("NEBIVOLOL")});
add("DOXAZOSIN",{adult_dose:1,max_single:16,max_daily:16,adult_max_daily:16,notes_ar:NOTE+"يبدأ 1 ملغ مساءً ويُرفع كل أسبوع إلى أسبوعين: حتى 8 ملغ لتضخم البروستاتا و16 للضغط. الجرعة الأولى قد تسبب هبوطًا ودوخة.",source:q2("DOXAZOSIN")});
add("MOXONIDINE",{adult_dose:0.2,max_single:0.4,max_daily:0.6,adult_max_daily:0.6,notes_ar:NOTE+"يبدأ 0.2 ملغ صباحًا ويُرفع حتى 0.4 كجرعة مفردة و0.6 يوميًاا مقسمة. لا يُوقف فجأة.",source:"https://www.medicines.org.uk/emc/product/1170/smpc"});
add("METHYLDOPA",{adult_dose:250,doses_per_day:2,frequency_ar:"مرتين إلى ثلاث يوميًاا",max_single:1000,max_daily:3000,adult_doses_per_day:2,adult_max_daily:3000,notes_ar:NOTE+"يبدأ 250 ملغ مرتين إلى ثلاث يوميًاا ويُعدَّل كل يومين على الأقل؛ المعتاد 500 إلى 2000 ملغ يوميًاا. الخيار الشائع الآمن لضغط الحمل.",source:q2("METHYLDOPA")});
add("LABETALOL",{adult_dose:100,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:800,max_daily:2400,adult_doses_per_day:2,adult_max_daily:2400,notes_ar:NOTE+"يبدأ 100 ملغ مرتين يوميًاا والمعتاد 200 إلى 400 مرتين؛ بحد 2400 يوميًاا. يُستخدم أيضًا لضغط الحمل.",source:q2("LABETALOL")});
add("INDAPAMIDE",{adult_dose:1.5,max_single:5,max_daily:5,adult_max_daily:5,notes_ar:NOTE+"معدّل الإطلاق 1.5 ملغ صباحًا (لا تُرفع فوقها). العادي: يبدأ 1.25 ملغ حتى 2.5 ملغ يوميًاا.",source:q2("INDAPAMIDE")});
add("HYDROCHLOROTHIAZID",Object.assign({},(D.doseRules["HYDROCHLOROTHIAZIDE"]||[{}])[0],{ingredient:"HYDROCHLOROTHIAZID",notes_ar:NOTE+"مدر ثيازيدي للضغط والوذمة؛ الاسمان تهجئتان لنفس المادة. الجرعة المعتادة 12.5 إلى 25 ملغ صباحًا.",source:q2("HYDROCHLOROTHIAZIDE")}));
add("ISOSORBIDE_DINITRATE",{adult_dose:20,doses_per_day:2,frequency_ar:"مرتين يوميًاا (مع فترة ليلية خالية منه)",max_single:40,max_daily:160,adult_doses_per_day:2,adult_max_daily:160,notes_ar:NOTE+"للذبحة: 5 إلى 40 ملغ مرتين إلى ثلاث يوميًاا مع فترة 12-14 ساعة خالية من النترات لمنع التحمل.",source:q2("ISOSORBIDE DINITRATE")});
add("TRIMETAZIDINE",{adult_dose:35,doses_per_day:2,frequency_ar:"مرتين يوميًاا مع الوجبات",max_single:35,max_daily:70,adult_doses_per_day:2,adult_max_daily:70,notes_ar:NOTE+"معدّل الإطلاق 35 ملغ مرتين يوميًاا (العادي 20 ملغ ثلاث مرات). علاج إضافي للذبحة المستقرة.",source:"https://myservier-me.com/wp-content/uploads/2023/05/Vastarel-MR-SmPC-03.2021-KSA.pdf"});
add("FINERENONE",{adult_dose:10,max_single:20,max_daily:20,adult_max_daily:20,notes_ar:NOTE+"يبدأ 10 أو 20 ملغ يوميًاا حسب eGFR والبوتاسيوم، والهدف 20 ملغ. راقب البوتاسيوم والكلى بعد 4 أسابيع.",source:q2("FINERENONE")});
add("APIXABAN",{adult_dose:5,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:5,max_daily:10,adult_doses_per_day:2,adult_max_daily:10,high_alert:true,notes_ar:NOTE+"للرجفان الأذيني 5 ملغ مرتين يوميًاا؛ تُخفض إلى 2.5 عند توفر اثنين: عمر 80+ أو وزن 60 كغ أو أقل أو كرياتينين 1.5+. جرعة الخثار الوريدي مختلفة.",source:q2("APIXABAN")});
add("RIVAROXABAN",{adult_dose:20,max_single:20,max_daily:20,adult_max_daily:20,high_alert:true,notes_ar:NOTE+"للرجفان الأذيني 20 ملغ مرة يوميًاا مع الطعام (15 عند القصور الكلوي). لعلاج الخثار: 15 مرتين يوميًاا 21 يومًا ثم 20 يوميًاا. للوقاية بعدها 10 يوميًاا.",source:q2("RIVAROXABAN")});
add("DABIGATRAN_ETEXILATE",{adult_dose:150,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:150,max_daily:300,adult_doses_per_day:2,adult_max_daily:300,high_alert:true,notes_ar:NOTE+"للرجفان والخثار 150 ملغ مرتين يوميًاا؛ 75 مرتين عند تصفية كرياتينين 15-30. لا تُفتح الكبسولة.",source:q2("DABIGATRAN")});
add("EDOXABAN",{adult_dose:60,max_single:60,max_daily:60,adult_max_daily:60,high_alert:true,notes_ar:NOTE+"60 ملغ مرة يوميًاا؛ تُخفض إلى 30 عند قصور كلوي أو وزن 60 كغ أو أقل أو مع مثبطات P-gp معينة. لا يُستخدم إن تجاوزت التصفية 95.",source:q2("EDOXABAN")});
add("TICAGRELOR",{adult_dose:90,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:90,max_daily:180,adult_doses_per_day:2,adult_max_daily:180,high_alert:true,notes_ar:NOTE+"بعد متلازمة الشريان التاجي الحادة: جرعة بدء 180 ملغ ثم 90 مرتين يوميًاا لسنة ثم 60 مرتين. يُعطى مع الأسبرين ولا يُوقف دون استشارة.",source:q2("TICAGRELOR")});
add("SIMVASTATIN",{adult_dose:20,max_single:40,max_daily:40,adult_max_daily:40,notes_ar:NOTE+"10 إلى 40 ملغ مساءً؛ الحد 40 ملغ ولا يُستخدم 80 إلا لمن استقر عليه طويلًا. تجنب عصير الجريب فروت.",source:q2("SIMVASTATIN")});
add("FLUVASTATIN",{adult_dose:40,doses_per_day:2,frequency_ar:"مرتين يوميًاا (أو ممتد الإطلاق مساءً)",max_single:80,max_daily:80,adult_doses_per_day:2,adult_max_daily:80,notes_ar:NOTE+"الكبسولات 40 ملغ مرتين يوميًاا، أو ممتد الإطلاق 80 ملغ مرة مساءً.",source:q2("FLUVASTATIN")});
add("PITAVASTATIN",{adult_dose:2,max_single:4,max_daily:4,adult_max_daily:4,notes_ar:NOTE+"يبدأ 1 إلى 2 ملغ مرة يوميًاا بحد 4 ملغ.",source:q2("PITAVASTATIN")});
add("EZETIMIBE",{adult_dose:10,max_single:10,max_daily:10,adult_max_daily:10,notes_ar:NOTE+"10 ملغ مرة يوميًاا، وحده أو مع الستاتين. يؤخذ قبل حمض الصفراء بساعتين أو بعدها بأربع.",source:"https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22ZETIA%22&limit=1"});
add("FENOFIBRATE",{adult_dose:145,max_single:160,max_daily:160,adult_max_daily:160,notes_ar:NOTE+"145 ملغ نانو (تعادل 160 عادي) مرة يوميًاا؛ 54 أو أقل عند القصور الكلوي. التراكيز تختلف حسب المستحضر فتحقق من العبوة.",source:q2("FENOFIBRATE")});
// --- Neuro/psych (batch 1) ---
add("DONEPEZIL",{adult_dose:5,max_single:23,max_daily:23,adult_max_daily:23,notes_ar:NOTE+"للخرف الخفيف-المتوسط: يبدأ 5 ملغ مساءً ويُرفع إلى 10 بعد 4-6 أسابيع؛ للمتوسط-الشديد يمكن 23 ملغ.",source:q2("DONEPEZIL")});
add("MEMANTINE",{adult_dose:5,max_single:20,max_daily:20,adult_max_daily:20,notes_ar:NOTE+"فوري الإطلاق: يبدأ 5 ملغ يوميًاا ويُزاد 5 أسبوعيًا حتى 10 ملغ مرتين يوميًاا. (ممتد الإطلاق: 7 حتى 28 ملغ يوميًاا.)",source:q2("MEMANTINE")});
add("RIVASTIGMINE",{adult_dose:1.5,doses_per_day:2,frequency_ar:"مرتين يوميًاا مع الطعام",max_single:6,max_daily:12,adult_doses_per_day:2,adult_max_daily:12,notes_ar:NOTE+"يبدأ 1.5 ملغ مرتين يوميًاا ويُرفع كل أسبوعين على الأقل حتى 6 ملغ مرتين.",source:q2("RIVASTIGMINE")});
add("ENTACAPONE",{adult_dose:200,doses_per_day:3,frequency_ar:"مع كل جرعة ليفودوبا",max_single:200,max_daily:1600,adult_doses_per_day:3,adult_max_daily:1600,notes_ar:NOTE+"200 ملغ مع كل جرعة كاربيدوبا/ليفودوبا بحد 8 مرات يوميًاا (1600 ملغ).",source:q2("ENTACAPONE")});
add("DULOXETINE",{adult_dose:30,max_single:60,max_daily:60,adult_max_daily:60,notes_ar:NOTE+"يبدأ 30 ملغ يوميًاا أسبوعًا ثم 60 للاكتئاب والقلق وآلام الأعصاب؛ الحد 60 (دُرست 120 دون فائدة ثابتة). تُبلع الكبسولة كاملة.",source:q2("DULOXETINE")});
add("VENLAFAXINE",{adult_dose:75,max_single:225,max_daily:225,adult_max_daily:225,notes_ar:NOTE+"ممتد الإطلاق 75 ملغ يوميًاا (يمكن البدء 37.5 أسبوعًا) ويُرفع بمقدار 75 كل 4 أيام على الأقل حتى 225. راقب الضغط.",source:q2("VENLAFAXINE")});
add("DESVENLAFAXINE",{adult_dose:50,max_single:50,max_daily:50,adult_max_daily:50,notes_ar:NOTE+"50 ملغ مرة يوميًاا؛ لم تثبت فائدة لأكثر منها. تُستخدم 25 للفطام التدريجي.",source:q2("DESVENLAFAXINE")});
add("AGOMELATINE",{adult_dose:25,max_single:50,max_daily:50,adult_max_daily:50,notes_ar:NOTE+"25 ملغ عند النوم؛ يمكن مضاعفتها إلى 50 بعد أسبوعين. وظائف الكبد قبل البدء وعند الأسابيع 3 و6 و12 و24.",source:"https://www.medicines.org.uk/emc/product/6564/smpc"});
add("VORTIOXETINE",{adult_dose:10,max_single:20,max_daily:20,adult_max_daily:20,notes_ar:NOTE+"يبدأ 10 ملغ يوميًاا ويُرفع حتى 20 حسب التحمل؛ 5 ملغ لكبار السن.",source:q2("VORTIOXETINE")});
add("CLOMIPRAMINE",{adult_dose:25,max_single:250,max_daily:250,adult_max_daily:250,notes_ar:NOTE+"للوسواس القهري: يبدأ 25 ملغ يوميًاا ويُزاد تدريجيًا خلال أسبوعين نحو 100، بحد 250 ملغ يوميًاا.",source:q2("CLOMIPRAMINE")});
add("AMITRIPTYLINE",{adult_dose:25,max_single:150,max_daily:150,adult_max_daily:150,notes_ar:NOTE+"للاكتئاب 25 إلى 75 ملغ مقسمة أو مساءً (حتى 150). وللألم العصبي والوقاية من الصداع 10 إلى 25 ملغ مساءً.",source:q2("AMITRIPTYLINE")});
add("BUPROPION",{adult_dose:150,max_single:200,max_daily:300,adult_max_daily:300,notes_ar:NOTE+"للاكتئاب: يبدأ 150 ملغ صباحًا وبعد 4 أيام قد تُزاد إلى 150 مرتين (الجرعة المفردة بحد 200). خطر النوبات يمنع تجاوز الحد.",source:q2("BUPROPION")});
add("FLUVOXAMINE",{adult_dose:50,max_single:300,max_daily:300,adult_max_daily:300,notes_ar:NOTE+"فوري الإطلاق: يبدأ 50 ملغ مساءً ويُزاد 50 أسبوعيًا حتى 300؛ فوق 100 تُقسم على مرتين. (ممتد الإطلاق يبدأ 100 مساءً.)",source:q2("FLUVOXAMINE")});
add("CLOZAPINE",{adult_dose:12.5,max_single:450,max_daily:900,adult_max_daily:900,high_alert:true,notes_ar:NOTE+"يبدأ 12.5 ملغ مرة أو مرتين يوميًاا ويُزاد 25-50 يوميًاا نحو 300-450 يوميًاا بحد 900. يلزم تسجيل ومراقبة عد الدم (خطر نقص المحببات).",source:q2("CLOZAPINE")});
add("PALIPERIDONE",{adult_dose:6,max_single:12,max_daily:12,adult_max_daily:12,notes_ar:NOTE+"للفصام: يبدأ 6 ملغ صباحًا (3 إلى 12). يُخفض عند القصور الكلوي. تُبلع كاملة.",source:q2("PALIPERIDONE")});
add("AMISULPRIDE",{adult_dose:400,max_single:800,max_daily:1200,adult_max_daily:1200,notes_ar:NOTE+"للفصام: 400 إلى 800 ملغ يوميًاا مقسمة (بحد 1200)؛ وبجرعة 50 إلى 300 للأعراض السلبية. أقل من 400 تعطى مرة يوميًاا. راقب القلب والبرولاكتين.",source:"https://bnf.nice.org.uk/drugs/amisulpride/"});
add("LURASIDONE",{adult_dose:40,max_single:160,max_daily:160,adult_max_daily:160,notes_ar:NOTE+"للفصام يبدأ 40 ملغ يوميًاا (40-80، حتى 160)، وللاكتئاب ثنائي القطب 20 ملغ (20-120). مع الطعام دائمًا.",source:q2("LURASIDONE")});
add("CARIPRAZINE",{adult_dose:1.5,max_single:6,max_daily:6,adult_max_daily:6,notes_ar:NOTE+"للفصام وهوس ثنائي القطب: يبدأ 1.5 ملغ يوميًاا ويُرفع إلى 3-6؛ لاكتئاب ثنائي القطب 1.5 إلى 3.",source:q2("CARIPRAZINE")});
add("BREXPIPRAZOLE",{adult_dose:1,max_single:4,max_daily:4,adult_max_daily:4,notes_ar:NOTE+"للفصام: يبدأ 1 ملغ يوميًاا نحو 2-4. وكعلاج مساعد للاكتئاب يبدأ 0.5-1 بحد 3 ملغ.",source:q2("BREXPIPRAZOLE")});
add("OXCARBAZEPINE",{adult_dose:300,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:1200,max_daily:2400,adult_doses_per_day:2,adult_max_daily:2400,notes_ar:NOTE+"للصرع البؤسي: يبدأ 300 ملغ مرتين يوميًاا ويُزاد 600 أسبوعيًا؛ المعتاد 1200 يوميًاا بحد 2400. راقب صوديوم الدم.",source:q2("OXCARBAZEPINE")});
add("LACOSAMIDE",{adult_dose:50,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:200,max_daily:400,adult_doses_per_day:2,adult_max_daily:400,notes_ar:NOTE+"كعلاج مساعد يبدأ 50 ملغ مرتين يوميًاا ويُزاد أسبوعيًا نحو 100 مرتين، بحد 400 يوميًاا (الأحادية تبدأ 100 مرتين).",source:q2("LACOSAMIDE")});
add("PERAMPANEL",{adult_dose:2,max_single:12,max_daily:12,adult_max_daily:12,notes_ar:NOTE+"للصرع: يبدأ 2 ملغ عند النوم ويُزاد 2 أسبوعيًا (4-8 للبؤسي، حتى 12 للمعمم). جرعة عند النوم لدوخته.",source:q2("PERAMPANEL")});
// --- Respiratory inhalers (batch 1); doses in mcg ---
const MCG={unit:"mcg",forms:["INHALER"]};
add("SALMETEROL",Object.assign({},MCG,{adult_dose:50,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:50,max_daily:100,adult_doses_per_day:2,adult_max_daily:100,notes_ar:NOTE+"بخاخة: 50 مكغ مرتين يوميًاا. لا يستخدم وحده في الربو (يلزم كورتيزون استنشاقي) وليس لإسعاف النوبة.",source:q2("SALMETEROL")}));
add("FORMOTEROL",Object.assign({},MCG,{adult_dose:12,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:24,max_daily:48,adult_doses_per_day:2,adult_max_daily:48,notes_ar:NOTE+"بخاخة: 12 مكغ مرتين يوميًاا (بحد 48). في المستحضرات المركبة مع بوديسونيد يُستخدم أيضًا عند الحاجة حسب البروتوكول.",source:q2("FORMOTEROL")}));
add("BECLOMETHASONE",Object.assign({},MCG,{adult_dose:200,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:400,max_daily:800,adult_doses_per_day:2,adult_max_daily:800,notes_ar:NOTE+"كورتيزون استنشاقي وقائي: 100 إلى 400 مكغ مرتين يوميًاا (المستحضرات فائقة النعومة فعالة بنصف الجرعة تقريبًا). اشطف الفم بعد كل استخدام.",source:q2("BECLOMETHASONE")}));
add("BUDESONIDE",Object.assign({},MCG,{adult_dose:200,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:800,max_daily:1600,adult_doses_per_day:2,adult_max_daily:1600,notes_ar:NOTE+"استنشاقي وقائي (بولميكورت): 200 إلى 400 مكغ مرتين يوميًاا بحد 1600. اشطف الفم بعد الاستخدام.",source:q2("BUDESONIDE")}));
add("BUDESONIDE",{forms:["SOLID"],adult_dose:9,max_single:9,max_daily:9,adult_max_daily:9,notes_ar:NOTE+"الفموي (إنتوكورت) لداء كرون والتهاب القولون المجهري: 9 ملغ صباحًا لثمانية أسابيع عادة. كبسولات تُبلع كاملة.",source:q2("BUDESONIDE")});
add("FLUTICASONE_PROPIONATE",Object.assign({},MCG,{adult_dose:250,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:500,max_daily:1000,adult_doses_per_day:2,adult_max_daily:1000,notes_ar:NOTE+"استنشاقي وقائي (فليكسوتايد): 100 إلى 500 مكغ مرتين يوميًاا حسب الشدة. اشطف الفم بعد الاستخدام.",source:q2("FLUTICASONE PROPIONATE")}));
add("FLUTICASONE_FUROATE",Object.assign({},MCG,{adult_dose:100,max_single:200,max_daily:200,adult_max_daily:200,notes_ar:NOTE+"استنشاقي وقائي مرة يوميًاا (أرنويتي/ضمن ريلفار): 100 مكغ يوميًاا ويُرفع إلى 200.",source:q2("FLUTICASONE FUROATE")}));
add("FLUTICASONE",Object.assign({},MCG,{adult_dose:250,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:500,max_daily:1000,adult_doses_per_day:2,adult_max_daily:1000,notes_ar:NOTE+"استنشاقي وقائي: البروبيونات 100-500 مكغ مرتين يوميًاا، والفوروات 100-200 مكغ مرة يوميًاا. تحقق من نوع الملح على العبوة.",source:q2("FLUTICASONE")}));
add("TIOTROPIUM_BROMIDE",Object.assign({},MCG,{adult_dose:18,max_single:18,max_daily:18,adult_max_daily:18,notes_ar:NOTE+"للانسداد الرئوي المزمن: 18 مكغ (كبسولة هانديهالر) مرة يوميًاا، أو رسبيمات رشّتان (2.5 مكغ) مرة يوميًاا. لا يُبتلع محلول الاستنشاق.",source:q2("TIOTROPIUM BROMIDE")}));
// --- Bone (weekly/monthly/SC: usage text carries the dose; daily rules only where daily) ---
add("ALENDRONATE_MONOSODIUM_TRIHYDR",{adult_dose:10,max_single:10,max_daily:10,adult_max_daily:10,notes_ar:NOTE+"اليومي: 10 ملغ صباحًا. والشائع أسبوعيًا: 70 ملغ صباحًا مرة أسبوعيًا. على معدة فارغة مع كوب ماء كامل والبقاء منتصبًا 30 دقيقة بلا طعام.",source:q2("ALENDRONATE SODIUM")});
add("IBANDRONIC_ACID",{adult_dose:2.5,max_single:2.5,max_daily:2.5,adult_max_daily:2.5,notes_ar:NOTE+"اليومي: 2.5 ملغ صباحًا. والشائع شهريًا: 150 ملغ مرة شهرية في نفس اليوم. على معدة فارغة مع ماء والبقاء منتصبًا ساعة.",source:q2("IBANDRONATE")});
// --- Rheum / immuno / GI / thyroid ---
add("HYDROXYCHLOROQUINE",{adult_dose:200,max_single:400,max_daily:400,adult_max_daily:400,notes_ar:NOTE+"للذئبة والروماتويد: 200 إلى 400 ملغ يوميًاا بحد 5 ملغ/كغ من الوزن الحقيقي. فحص عيون أساسي ثم سنوي بعد 5 سنوات.",source:q2("HYDROXYCHLOROQUINE")});
add("MESALAZINE",{forms:["SOLID","SACHET"],adult_dose:1000,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:1600,max_daily:4800,adult_doses_per_day:2,adult_max_daily:4800,notes_ar:NOTE+"تختلف حسب المستحضر: بنتاسا 1 غ مرتين يوميًاا، أساكول 800 ملغ ثلاث مرات، والنوبة حتى 4.8 غ يوميًاا. تحقق من نشرة المستحضر.",source:q2("MESALAMINE")});
add("MYCOPHENOLATE_MOFETIL",{adult_dose:1000,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:1500,max_daily:3000,adult_doses_per_day:2,adult_max_daily:3000,high_alert:true,notes_ar:NOTE+"لزراعة الأعضاء (وخارج الملصق للمناعة): المعتاد 1 غ مرتين يوميًاا، بحد 3 غ حسب العضو. مثبط مناعة قوي ويمنع في الحمل.",source:q2("MYCOPHENOLATE MOFETIL")});
add("MYCOPHENOLATE",{adult_dose:720,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:720,max_daily:1440,adult_doses_per_day:2,adult_max_daily:1440,high_alert:true,notes_ar:NOTE+"حمض الميكوفينوليك (مايفورتيك): 720 ملغ مرتين يوميًاا (تكافئ 1 غ موفيتيل). مثبط مناعة قوي.",source:q2("MYCOPHENOLIC ACID")});
add("TACROLIMUS_ORAL",{no_auto:true,high_alert:true,forms:["SOLID"],notes_ar:NOTE+"تاكروليموس مثبط مناعة للزراعة؛ الجرعة بالملغ/كغ مرتين يوميًاا وتُضبط على مستوى الدواء في الدم (تراف). لا جرعة ثابتة.",source:q2("TACROLIMUS")});
add("CARBIMAZOLE",{adult_dose:15,max_single:60,max_daily:60,adult_max_daily:60,notes_ar:NOTE+"لفرط الدرقية: يبدأ 15 إلى 40 ملغ يوميًاا (مقسمة) حتى التعادل ثم 5 إلى 15 صيانة. أوقفه وراجع فورًا عند التهاب حلق أو حمى (نقص المحببات).",source:"https://bnf.nice.org.uk/drugs/carbimazole/"});
// --- Urology / ED ---
add("TADALAFIL",{adult_dose:10,frequency_ar:"عند الحاجة قبل الجماع (بحد مرة يوميًاا)",max_single:20,max_daily:20,adult_max_daily:20,notes_ar:NOTE+"للانتصاب عند الحاجة: 10 ملغ قبل الجماع بـ 30 دقيقة (حتى 20). أو يوميًاا 2.5 إلى 5 ملغ، وهي أيضًا جرعة تضخم البروستاتا.",source:q2("TADALAFIL")});
add("VARDENAFIL",{adult_dose:10,frequency_ar:"عند الحاجة قبل الجماع (بحد مرة يوميًاا)",max_single:20,max_daily:20,adult_max_daily:20,notes_ar:NOTE+"10 ملغ قبل الجماع بنحو ساعة (5 إلى 20). يبدأ 5 ملغ لكبار السن وبعض التداخلات. يمنع مع النترات.",source:q2("VARDENAFIL")});
add("FINASTERIDE",{adult_dose:5,max_single:5,max_daily:5,adult_max_daily:5,notes_ar:NOTE+"لتضخم البروستاتا الحميد: 5 ملغ مرة يوميًاا لأشهر قبل تحسن الأعراض.",source:q2("FINASTERIDE")});
add("FINASTERIDE 1 MG",{adult_dose:1,max_single:1,max_daily:1,adult_max_daily:1,notes_ar:NOTE+"لتساقط الشعر الذكوري: 1 ملغ مرة يوميًاا؛ النتيجة بعد 3-6 أشهر وتزول بإيقافه.",source:q2("FINASTERIDE")});
add("DUTASTERIDE",{adult_dose:0.5,max_single:0.5,max_daily:0.5,adult_max_daily:0.5,notes_ar:NOTE+"لتضخم البروستاتا الحميد: 0.5 ملغ مرة يوميًاا. تُبلع الكبسولة كاملة.",source:q2("DUTASTERIDE")});
add("ALFUZOSIN",{adult_dose:10,max_single:10,max_daily:10,adult_max_daily:10,notes_ar:NOTE+"ممتد الإطلاق 10 ملغ مرة يوميًاا بعد وجبة لأعراض تضخم البروستاتا. الجرعة الأولى قد تسبب دوخة.",source:q2("ALFUZOSIN")});
add("SILODOSIN",{adult_dose:8,max_single:8,max_daily:8,adult_max_daily:8,notes_ar:NOTE+"8 ملغ مرة يوميًاا مع وجبة (4 ملغ عند القصور الكلوي المتوسط). قد يسبب قذفًا رجوعيًا.",source:q2("SILODOSIN")});
add("SOLIFENACIN",{adult_dose:5,max_single:10,max_daily:10,adult_max_daily:10,notes_ar:NOTE+"للمثانة النشطة: 5 ملغ مرة يوميًاا ويمكن رفعها إلى 10.",source:q2("SOLIFENACIN")});
add("TOLTERODINE",{adult_dose:4,max_single:4,max_daily:4,adult_max_daily:4,notes_ar:NOTE+"ممتد الإطلاق 4 ملغ مرة يوميًاا (يبدأ 2 عند القصور الكلوي أو الكبدي). العادي 1-2 ملغ مرتين يوميًاا.",source:q2("TOLTERODINE")});
add("MIRABEGRON",{adult_dose:25,max_single:50,max_daily:50,adult_max_daily:50,notes_ar:NOTE+"للمثانة النشطة: يبدأ 25 ملغ مرة يوميًاا ويُرفع إلى 50 بعد 4-8 أسابيع. تُبلع كاملة.",source:q2("MIRABEGRON")});
add("VARENICLINE",{adult_dose:1,doses_per_day:2,frequency_ar:"مرتين يوميًاا",max_single:1,max_daily:2,adult_doses_per_day:2,adult_max_daily:2,notes_ar:NOTE+"للإقلاع عن التدخين بتصعيد: أيام 1-3 نصف ملغ يوميًاا، أيام 4-7 نصف ملغ مرتين، ثم 1 ملغ مرتين يوميًاا 11 أسبوعًا.",source:q2("VARENICLINE")});
// --- Entresto: stop the valsartan-rule misfire, dosing is titrated ---
add("SACUBITRIL",{no_auto:true,high_alert:true,forms:["SOLID"],notes_ar:NOTE+"إنترستو (ساكوبيتريل/فالسارتان): يبدأ 49/51 ملغ مرتين يوميًاا (24/26 لمن لم يستخدم مثبط RAAS أو جرعة منخفضة منه) ويُضاعف كل 2-4 أسابيع نحو 97/103 مرتين. أوقف مثبط ACEI قبله 36 ساعة.",source:q2("SACUBITRIL")});
})(globalThis.__DOSAGE_DATA__);
