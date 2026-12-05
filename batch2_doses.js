/* BATCH 2 added dose rules - pending doctor review.
   Adult oral doses only (starting dose shown). Written from product label knowledge (US FDA / UK SmPC / BNF);
   NOT machine-verified against live labels. Same review badge as the other added doses. */
(function (D) {
  const base = {
    mg_per_kg_dose: null, doses_per_day: 1, frequency_ar: "مرة واحدة يوميًا", unit: "mg", max_single: null,
    max_daily: null, max_daily_per_kg: null, min_single: null, min_age_months: 216,
    min_weight_kg: 0, adult_dose: null, adult_doses_per_day: 1, adult_max_daily: null,
    age_bands: [], weight_bands: [], conc_mg_ml: null, forms: ["SOLID"], route_keywords: [],
    high_alert: false, no_auto: false, adult_only: true, added: true
  };
  const HOLD_MSG = "جرعة هذا الدواء قيد المراجعة ولا تُعرض حاليًا. المعلومات الأخرى (الاستخدام والتداخلات) متاحة. راجع النشرة الرسمية أو الصيدلي.";
  const add = (key, o) => { const h = Object.assign({}, o, { held_notes_ar: o.notes_ar, held_source: o.source, notes_ar: HOLD_MSG, source: "" }); D.doseRules[key] = [Object.assign({ ingredient: key }, base, h, { no_auto: true, held: true, added: false })]; };
  const NOTE = "جرعة مضافة وتحتاج مراجعة صيدلي أو طبيب. ";
  add("BETAHISTINE", {adult_dose:16, doses_per_day:3, frequency_ar:"3 مرات يوميًا", max_single:16, max_daily:48, adult_doses_per_day:3, adult_max_daily:48, notes_ar: NOTE + "المدى المعتاد 8 إلى 16 ملغ ثلاث مرات يوميًا مع الطعام، بحد أقصى 48 ملغ يوميًا.", source:"https://www.medicines.org.uk/emc/"});
  add("VALACICLOVIR", {adult_dose:500, doses_per_day:2, frequency_ar:"مرتين يوميًا", max_single:1000, max_daily:3000, adult_doses_per_day:2, adult_max_daily:3000, notes_ar: NOTE + "تختلف حسب الحالة: الهربس التناسلي 500 ملغ مرتين يوميًا، الحزام الناري 1000 ملغ 3 مرات يوميًا لمدة 7 أيام، الهربس الشفوي 2000 ملغ مرتين في يوم واحد. تُعدل الجرعة في القصور الكلوي.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22valacyclovir%22&limit=1"});
  add("MOXIFLOXACIN", {adult_dose:400, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:400, max_daily:400, adult_doses_per_day:1, adult_max_daily:400, notes_ar: NOTE + "400 ملغ مرة يوميًا، والمدة حسب الحالة (5 إلى 14 يومًا). للأقراص فقط.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22moxifloxacin%22&limit=1"});
  add("TERBINAFINE", {adult_dose:250, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:250, max_daily:250, adult_doses_per_day:1, adult_max_daily:250, notes_ar: NOTE + "250 ملغ مرة يوميًا؛ مدة العلاج 6 أسابيع لفطر الأظافر اليدين و12 أسبوعًا للقدمين. للأقراص فقط.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22terbinafine%22&limit=1"});
  add("ELETRIPTAN", {adult_dose:40, doses_per_day:1, frequency_ar:"عند الحاجة", max_single:40, max_daily:80, adult_doses_per_day:1, adult_max_daily:80, notes_ar: NOTE + "20 إلى 40 ملغ عند بداية النوبة؛ يمكن تكرار جرعة بعد ساعتين إن عادت النوبة، بحد أقصى 80 ملغ يوميًا (40 ملغ للجرعة الواحدة).", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22eletriptan%22&limit=1"});
  add("ATOMOXETINE", {adult_dose:40, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:100, max_daily:100, adult_doses_per_day:1, adult_max_daily:100, notes_ar: NOTE + "البالغون: يبدأ 40 ملغ يوميًا ثم يُزاد بعد 3 أيام على الأقل إلى 80 ملغ، وحد أقصى 100 ملغ يوميًا، صباحًا أو مقسمة.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22atomoxetine%22&limit=1"});
  add("CLOMIFENE CITRATE", {adult_dose:50, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا لمدة 5 أيام", max_single:100, max_daily:100, adult_doses_per_day:1, adult_max_daily:100, notes_ar: NOTE + "50 ملغ يوميًا لمدة 5 أيام تبدأ من اليوم الثالث إلى الخامس من الدورة، وتُزاد إلى 100 ملغ في الدورة التالية عند عدم الاستجابة. يحتاج متابعة طبية.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22clomiphene%22&limit=1"});
  add("LETROZOLE", {adult_dose:2.5, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:2.5, max_daily:2.5, adult_doses_per_day:1, adult_max_daily:2.5, notes_ar: NOTE + "2.5 ملغ مرة يوميًا. استخدامه لتحفيز الإباضة خارج الاستطباب المسجل.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22letrozole%22&limit=1"});
  add("TAMOXIFEN", {adult_dose:20, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:20, max_daily:40, adult_doses_per_day:1, adult_max_daily:40, notes_ar: NOTE + "20 ملغ يوميًا (حتى 40 ملغ مقسمة حسب الحالة)، والمدة عادة 5 إلى 10 سنوات.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22tamoxifen%22&limit=1"});
  add("TRANEXAMIC ACID", {adult_dose:1000, doses_per_day:3, frequency_ar:"3 مرات يوميًا لمدة تصل إلى 4 أيام", max_single:1300, max_daily:3900, adult_doses_per_day:3, adult_max_daily:3900, notes_ar: NOTE + "غزارة الطمث: 1000 ملغ ثلاث مرات يوميًا (النشرة البريطانية) أو 1300 ملغ ثلاث مرات (النشرة الأمريكية) لمدة تصل إلى 4 إلى 5 أيام أثناء الدورة. تُخفّض في القصور الكلوي.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22tranexamic%22&limit=1"});
  add("DIMENHYDRINATE", {adult_dose:50, doses_per_day:4, frequency_ar:"كل 6 ساعات عند الحاجة", max_single:100, max_daily:400, adult_doses_per_day:4, adult_max_daily:400, notes_ar: NOTE + "50 إلى 100 ملغ كل 4 إلى 6 ساعات، بحد أقصى 400 ملغ يوميًا. يسبب نعاسًا.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22dimenhydrinate%22&limit=1"});
  add("PENTOXIFYLLINE", {adult_dose:400, doses_per_day:3, frequency_ar:"3 مرات يوميًا", max_single:400, max_daily:1200, adult_doses_per_day:3, adult_max_daily:1200, notes_ar: NOTE + "400 ملغ 3 مرات يوميًا مع الوجبات، وقد تُخفّض إلى مرتين عند عدم التحمل.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22pentoxifylline%22&limit=1"});
  add("CINACALCET", {adult_dose:30, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:180, max_daily:180, adult_doses_per_day:1, adult_max_daily:180, notes_ar: NOTE + "البداية 30 ملغ يوميًا مع الطعام وتُعدل كل 2 إلى 4 أسابيع حسب الكالسيوم والـPTH، وحد أقصى 180 ملغ يوميًا.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22cinacalcet%22&limit=1"});
  add("TROSPIUM CHLORIDE", {adult_dose:20, doses_per_day:2, frequency_ar:"مرتين يوميًا", max_single:20, max_daily:40, adult_doses_per_day:2, adult_max_daily:40, notes_ar: NOTE + "20 ملغ مرتين يوميًا على معدة فارغة (قبل الأكل بساعة). 20 ملغ مساءً لكبار السن فوق 75 سنة أو القصور الكلوي.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22trospium%22&limit=1"});
  add("DIENOGEST", {adult_dose:2, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:2, max_daily:2, adult_doses_per_day:1, adult_max_daily:2, notes_ar: NOTE + "2 ملغ يوميًا باستمرار دون فترة راحة.", source:"https://www.medicines.org.uk/emc/"});
  add("TIBOLONE", {adult_dose:2.5, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:2.5, max_daily:2.5, adult_doses_per_day:1, adult_max_daily:2.5, notes_ar: NOTE + "2.5 ملغ يوميًا، تُبدأ بعد مرور سنة على الأقل على انقطاع الطمث.", source:"https://www.medicines.org.uk/emc/"});
  add("SEVELAMER", {adult_dose:800, doses_per_day:3, frequency_ar:"3 مرات يوميًا مع الوجبات", max_single:1600, max_daily:4800, adult_doses_per_day:3, adult_max_daily:4800, notes_ar: NOTE + "البداية 800 ملغ ثلاث مرات يوميًا مع الوجبات (حسب الفوسفور في الدم)، وتُعدل كل أسبوعين تقريبًا.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22sevelamer%22&limit=1"});
  add("ICOSAPENT ETHYL", {adult_dose:2000, doses_per_day:2, frequency_ar:"مرتين يوميًا مع الطعام", max_single:2000, max_daily:4000, adult_doses_per_day:2, adult_max_daily:4000, notes_ar: NOTE + "2000 ملغ (كبسولتان من 1 غرام) مرتين يوميًا مع الطعام.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22icosapent%22&limit=1"});
  add("UPADACITINIB", {adult_dose:15, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:30, max_daily:30, adult_doses_per_day:1, adult_max_daily:30, notes_ar: NOTE + "التهاب المفاصل الروماتويدي 15 ملغ يوميًا. 30 ملغ لبعض الاستطبابات (كرون والتهاب القولون التقرحي والأكزيما) وفق النشرة. يحتاج متابعة تحاليل.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22upadacitinib%22&limit=1"});
  add("TOFACITINIB", {adult_dose:5, doses_per_day:2, frequency_ar:"مرتين يوميًا", max_single:10, max_daily:20, adult_doses_per_day:2, adult_max_daily:20, notes_ar: NOTE + "5 ملغ مرتين يوميًا للروماتويد والصدفية المفصلية. 10 ملغ مرتين لبداية علاج التهاب القولون التقرحي فقط. يحتاج متابعة تحاليل.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22tofacitinib%22&limit=1"});
  add("UBROGEPANT", {adult_dose:50, doses_per_day:1, frequency_ar:"عند الحاجة", max_single:100, max_daily:200, adult_doses_per_day:1, adult_max_daily:200, notes_ar: NOTE + "50 أو 100 ملغ عند بداية النوبة، ويمكن تكرار جرعة بعد ساعتين على الأقل، بحد أقصى 200 ملغ خلال 24 ساعة.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ubrogepant%22&limit=1"});
  add("RIMEGEPANT", {adult_dose:75, doses_per_day:1, frequency_ar:"عند الحاجة", max_single:75, max_daily:75, adult_doses_per_day:1, adult_max_daily:75, notes_ar: NOTE + "75 ملغ قرص يذوب في الفم عند بداية النوبة، بحد أقصى 75 ملغ خلال 24 ساعة.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22rimegepant%22&limit=1"});
  add("DIACEREIN", {adult_dose:50, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:100, max_daily:100, adult_doses_per_day:1, adult_max_daily:100, notes_ar: NOTE + "50 ملغ مساءً مع العشاء لأول 2 إلى 4 أسابيع، ثم 50 ملغ مرتين يوميًا. قد يسبب إسهالًا.", source:"https://www.medicines.org.uk/emc/"});
  add("ITRACONAZOLE", {adult_dose:200, doses_per_day:1, frequency_ar:"مرة واحدة يوميًا", max_single:200, max_daily:400, adult_doses_per_day:1, adult_max_daily:400, notes_ar: NOTE + "الكبسولات 200 ملغ مرة يوميًا مع وجبة كاملة (حتى 400 ملغ حسب الحالة). تتفاعل مع أدوية كثيرة.", source:"https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22itraconazole%22&limit=1"});
})(globalThis.__DOSAGE_DATA__);
(function(){const U=globalThis.__DOSAGE_USAGE__=globalThis.__DOSAGE_USAGE__||{};
U["BETAHISTINE"]="لعلاج دوار مينيير (الدوخة الدوارية والطنين وفقدان السمع المرتبط به).";
U["VALACICLOVIR"]="مضاد فيروسات لعلاج الهربس البسيط (الشفوي والتناسلي) والحزام الناري.";
U["MOXIFLOXACIN"]="مضاد حيوي من الكينولونات (أقراص) لالتهاب الجيوب والالتهاب الرئوي والتهاب الشعب الهوائية وعدوى الجلد.";
U["TERBINAFINE"]="مضاد فطريات بالفم لفطر الأظافر وبعض فطريات الجلد والقدم الرياضي واسعة الانتشار.";
U["ELETRIPTAN"]="لعلاج نوبة الصداع النصفي الحادة (ليس للوقاية).";
U["ATOMOXETINE"]="علاج اضطراب فرط الحركة وتشتت الانتباه (ADHD) وهو غير منبّه.";
U["CLOMIFENE CITRATE"]="محفّز للإباضة لعلاج العقم الناتج عن اضطراب الإباضة.";
U["LETROZOLE"]="مثبّط للأروماتاز لعلاج سرطان الثدي الإيجابي المستقبلات الهرمونية بعد انقطاع الطمث.";
U["TAMOXIFEN"]="علاج سرطان الثدي الإيجابي المستقبلات الهرمونية والوقاية في الحالات عالية الخطورة.";
U["TRANEXAMIC ACID"]="مضاد للتحلل الفيبريني لتقليل غزارة الطمث والنزف.";
U["DIMENHYDRINATE"]="للوقاية من دوار الحركة والغثيان والقيء.";
U["PENTOXIFYLLINE"]="لعلاج العرج المتقطع الناتج عن مرض الشرايين الطرفية.";
U["CINACALCET"]="لعلاج فرط نشاط جارات الدرقية الثانوي لدى مرضى الغسيل الكلوي وارتفاع الكالسيوم في سرطان جارات الدرقية.";
U["TROSPIUM CHLORIDE"]="لعلاج فرط نشاط المثانة وسلس البول الإلحاحي.";
U["DIENOGEST"]="هرمون بروجستيني لعلاج بطانة الرحم المهاجرة (الانتباذ البطاني الرحمي).";
U["TIBOLONE"]="لعلاج أعراض انقطاع الطمث ومنع هشاشة العظام بعده.";
U["SEVELAMER"]="رابط للفوسفات لخفض الفوسفور لدى مرضى الغسيل الكلوي.";
U["ICOSAPENT ETHYL"]="لخفض الدهون الثلاثية العالية جدًا وتقليل خطر أحداث القلب لدى المرضى المعرضين لها.";
U["UPADACITINIB"]="مثبّط JAK للروماتويد والصدفية المفصلية والتهاب الفقار والأكزيما والأمراض الالتهابية المعوية.";
U["TOFACITINIB"]="مثبّط JAK للروماتويد والصدفية المفصلية والتهاب القولون التقرحي.";
U["UBROGEPANT"]="لعلاج نوبة الصداع النصفي الحادة (مناهض CGRP).";
U["RIMEGEPANT"]="لعلاج نوبة الصداع النصفي الحادة، وللوقاية بجرعة 75 ملغ يومًا بعد يوم.";
U["DIACEREIN"]="لعلاج أعراض هشاشة المفاصل (الفصال العظمي).";
U["ITRACONAZOLE"]="مضاد فطريات للمبيضات وفطر الأظافر والفطريات الجلدية والجهازية.";
})();
