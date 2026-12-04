/* ADDED DOSES - need pharmacist/doctor review before relying on them.
   Source: US FDA drug labels via openFDA (api.fda.gov/drug/label.json), "Dosage and Administration" section, checked 2026-12-04.
   Adults only. Starting dose shown; indication-specific doses vary, always check the label/prescriber. */
(function (D) {
  const OD = "مرة واحدة يوميًا";
  const base = {
    mg_per_kg_dose: null, doses_per_day: 1, frequency_ar: OD, unit: "mg", max_single: null,
    max_daily: null, max_daily_per_kg: null, min_single: null, min_age_months: 216,
    min_weight_kg: 0, adult_doses_per_day: 1, age_bands: [], weight_bands: [], conc_mg_ml: null,
    forms: ["SOLID"], route_keywords: [], high_alert: false, no_auto: false, adult_only: true,
    added: true
  };
  const q = (k) => "https://api.fda.gov/drug/label.json?search=openfda.generic_name:" + k + "+AND+openfda.route:ORAL&limit=1";
  const add = (key, o) => { D.doseRules[key] = [Object.assign({ ingredient: key }, base, o)]; };
  const NOTE = "جرعة مضافة وتحتاج مراجعة صيدلي أو طبيب. ";
  add("ATORVASTATIN", { adult_dose: 10, max_single: 80, max_daily: 80, adult_max_daily: 80,
    notes_ar: NOTE + "البداية 10 إلى 20 ملغ يوميًا والمدى 10 إلى 80 ملغ (أو 40 ملغ للحاجة لخفض LDL أكثر من 45%).", source: q("atorvastatin") });
  add("ROSUVASTATIN", { adult_dose: 5, max_single: 40, max_daily: 40, adult_max_daily: 40,
    notes_ar: NOTE + "المدى 5 إلى 40 ملغ يوميًا. الآسيويون ومرضى الكلى الشديد يبدؤون بـ 5 ملغ (الكلى: لا يتجاوز 10 ملغ).", source: q("rosuvastatin") });
  add("GLIMEPIRIDE", { adult_dose: 1, max_single: 8, max_daily: 8, adult_max_daily: 8,
    notes_ar: NOTE + "البداية 1 أو 2 ملغ مع الفطور، والزيادة كل 1 إلى 2 أسبوع، والحد الأقصى 8 ملغ. كبار السن والكلى يبدؤون بـ 1 ملغ. خطر هبوط السكر.", source: q("glimepiride") });
  add("CELECOXIB", { adult_dose: 200, max_single: 400, max_daily: 400, adult_max_daily: 400,
    notes_ar: NOTE + "التهاب المفاصل العظمي: 200 ملغ مرة يوميًا أو 100 ملغ مرتين. الروماتويد: 100 إلى 200 ملغ مرتين. خفض 50% عند ضعف الكبد المتوسط.", source: q("celecoxib") });
  add("SUMATRIPTAN", { adult_dose: 50, max_single: 100, max_daily: 200, adult_max_daily: 200,
    frequency_ar: "عند نوبة الصداع، ويمكن جرعة ثانية بعد ساعتين على الأقل",
    notes_ar: NOTE + "الجرعة 25 أو 50 أو 100 ملغ. الحد الأقصى 200 ملغ خلال 24 ساعة. ضعف الكبد: لا تزيد الجرعة عن 50 ملغ.", source: q("sumatriptan") });
  add("MELOXICAM", { adult_dose: 7.5, max_single: 15, max_daily: 15, adult_max_daily: 15,
    notes_ar: NOTE + "البداية 7.5 ملغ مرة يوميًا وقد ترفع إلى 15 ملغ كحد أقصى. غسيل الكلى: 7.5 ملغ كحد أقصى.", source: q("meloxicam") });
  add("DAPAGLIFLOZIN", { adult_dose: 5, max_single: 10, max_daily: 10, adult_max_daily: 10,
    notes_ar: NOTE + "للسكري: البداية 5 ملغ ويمكن 10 ملغ. للقلب والكلى: 10 ملغ. راجع وظائف الكلى.", source: q("dapagliflozin") });
  add("FEXOFENADINE", { adult_dose: 180, max_single: 180, max_daily: 180, adult_max_daily: 180,
    notes_ar: NOTE + "للبالغين والأطفال 12 سنة فأكثر: 180 ملغ مرة يوميًا (ملصق OTC). لا يزيد عن قرص في 24 ساعة. مرضى الكلى: استشر الطبيب.", source: q("fexofenadine") });
  D.addedDoseKeys = ["ATORVASTATIN","ROSUVASTATIN","GLIMEPIRIDE","CELECOXIB","SUMATRIPTAN","MELOXICAM","DAPAGLIFLOZIN","FEXOFENADINE"];
})(globalThis.__DOSAGE_DATA__);
