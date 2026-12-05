# جرعات مضافة تحتاج مراجعة (Added doses, pending review)

كل ما يلي أُضيف في ملف extra_doses.js وليس في البيانات الأصلية. بالغون فقط. تظهر في التطبيق بشارة "جرعة مضافة، تحتاج مراجعة" ومعها رابط المصدر.
المصدر: ملصقات FDA الأمريكية عبر openFDA، قسم Dosage and Administration، بتاريخ 2026-12-04.

| المادة | الجرعة المضافة | الحد الأقصى اليومي | رابط المصدر |
|---|---|---|---|
| Atorvastatin | 10 ملغ مرة يوميًا (البداية 10-20، المدى 10-80) | 80 ملغ | https://api.fda.gov/drug/label.json?search=openfda.generic_name:atorvastatin+AND+openfda.route:ORAL&limit=1 |
| Rosuvastatin | 5 ملغ مرة يوميًا (المدى 5-40) | 40 ملغ | https://api.fda.gov/drug/label.json?search=openfda.generic_name:rosuvastatin+AND+openfda.route:ORAL&limit=1 |
| Glimepiride | 1 ملغ مع الفطور (البداية 1-2) | 8 ملغ | https://api.fda.gov/drug/label.json?search=openfda.generic_name:glimepiride+AND+openfda.route:ORAL&limit=1 |
| Celecoxib | 200 ملغ مرة يوميًا (التهاب المفاصل العظمي) | 400 ملغ | https://api.fda.gov/drug/label.json?search=openfda.generic_name:celecoxib+AND+openfda.route:ORAL&limit=1 |
| Sumatriptan | 50 ملغ عند النوبة، جرعة ثانية بعد ساعتين (25/50/100) | 200 ملغ | https://api.fda.gov/drug/label.json?search=openfda.generic_name:sumatriptan+AND+openfda.route:ORAL&limit=1 |
| Meloxicam | 7.5 ملغ مرة يوميًا | 15 ملغ | https://api.fda.gov/drug/label.json?search=openfda.generic_name:meloxicam+AND+openfda.route:ORAL&limit=1 |
| Dapagliflozin | 5 ملغ مرة يوميًا للسكري (10 ملغ لباقي الاستطبابات) | 10 ملغ | https://api.fda.gov/drug/label.json?search=openfda.generic_name:dapagliflozin+AND+openfda.route:ORAL&limit=1 |
| Fexofenadine | 180 ملغ مرة يوميًا (12 سنة فأكثر، ملصق OTC) | 180 ملغ | https://api.fda.gov/drug/label.json?search=openfda.generic_name:fexofenadine+AND+openfda.route:ORAL&limit=1 |

لم أضف: sitagliptin وlinagliptin وempagliflozin وezetimibe (النتيجة المتاحة كانت دواء مركبًا ولم يصح اعتمادها)، ولا الأدوية التي تختلف جرعتها حسب الاستطباب (apixaban، tadalafil، فيتامينات، أعشاب).
للحذف: احذف سطر extra_doses.js من index.html.

# دفعة الأدوية المزمنة (batch 1) — 2026-12-05

كل ما يلي في ملف chronic_doses.js ويحمل نفس شارة المراجعة. بالغون فقط. الجرعة الظاهرة هي جرعة البدء الشائعة.

| المادة | الجرعة الشائعة | التكرار | الحد اليومي | المصدر |
|---|---|---|---|---|
| PIOGLITAZONE | 15 mg | مرة واحدة يوميًا | 45 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22PIOGLITAZONE%22&limit=1 |
| GLICLAZIDE | 30 mg | مرة واحدة يوميًا | 120 mg | https://bnf.nice.org.uk/drugs/Gliclazide/ |
| GLIBENCLAMIDE | 5 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22GLYBURIDE%22&limit=1 |
| SITAGLIPTIN | 100 mg | مرة واحدة يوميًا | 100 mg | https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22JANUVIA%22&limit=1 |
| VILDAGLIPTIN | 50 mg | مرتين يوميًاا | 100 mg | https://www.medicines.org.uk/emc/product/6225/smpc |
| LINAGLIPTIN | 5 mg | مرة واحدة يوميًا | 5 mg | https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22TRADJENTA%22&limit=1 |
| ALOGLIPTIN | 25 mg | مرة واحدة يوميًا | 25 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ALOGLIPTIN%22&limit=1 |
| EMPAGLIFLOZIN | 10 mg | مرة واحدة يوميًا | 25 mg | https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22JARDIANCE%22&limit=1 |
| REPAGLINIDE | 1 mg | ثلاث مرات يوميًاا قبل الوجبات | 16 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22REPAGLINIDE%22&limit=1 |
| INSULIN_GLARGINE | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_DETEMIR | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_DEGLUDEC | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_LISPRO | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_ASPART | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSU_ASPART | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_GLULISINE | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_NEUTRAL | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_ISOPHANE | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_NPH | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_PROTAMI | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSU_ASPART_PROTAM | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| IRBESARTAN | 150 mg | مرة واحدة يوميًا | 300 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22IRBESARTAN%22&limit=1 |
| CANDESARTAN | 16 mg | مرة واحدة يوميًا | 32 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22CANDESARTAN%22&limit=1 |
| TELMISARTAN | 40 mg | مرة واحدة يوميًا | 80 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TELMISARTAN%22&limit=1 |
| OLMESARTAN | 20 mg | مرة واحدة يوميًا | 40 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22OLMESARTAN%22&limit=1 |
| AZILSARTAN | 80 mg | مرة واحدة يوميًا | 80 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22AZILSARTAN%22&limit=1 |
| RAMIPRIL | 5 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22RAMIPRIL%22&limit=1 |
| PERINDOPRIL | 4 mg | مرة واحدة يوميًا | 16 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22PERINDOPRIL%22&limit=1 |
| NIFEDIPINE | 30 mg | مرة واحدة يوميًا | 120 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22NIFEDIPINE%22&limit=1 |
| LERCANIDIPINE | 10 mg | مرة واحدة يوميًا | 20 mg | https://www.medicines.org.uk/emc/product/9878/smpc |
| CARVEDILOL | 6.25 mg | مرتين يوميًاا مع الطعام | 100 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22CARVEDILOL%22&limit=1 |
| NEBIVOLOL | 5 mg | مرة واحدة يوميًا | 40 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22NEBIVOLOL%22&limit=1 |
| DOXAZOSIN | 1 mg | مرة واحدة يوميًا | 16 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DOXAZOSIN%22&limit=1 |
| MOXONIDINE | 0.2 mg | مرة واحدة يوميًا | 0.6 mg | https://www.medicines.org.uk/emc/product/1170/smpc |
| METHYLDOPA | 250 mg | مرتين إلى ثلاث يوميًاا | 3000 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22METHYLDOPA%22&limit=1 |
| LABETALOL | 100 mg | مرتين يوميًاا | 2400 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22LABETALOL%22&limit=1 |
| INDAPAMIDE | 1.5 mg | مرة واحدة يوميًا | 5 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INDAPAMIDE%22&limit=1 |
| HYDROCHLOROTHIAZID | 25 mg | مرة واحدة يوميًا | 50 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22HYDROCHLOROTHIAZIDE%22&limit=1 |
| ISOSORBIDE_DINITRATE | 20 mg | مرتين يوميًاا (مع فترة ليلية خالية منه) | 160 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ISOSORBIDE DINITRATE%22&limit=1 |
| TRIMETAZIDINE | 35 mg | مرتين يوميًاا مع الوجبات | 70 mg | https://myservier-me.com/wp-content/uploads/2023/05/Vastarel-MR-SmPC-03.2021-KSA.pdf |
| FINERENONE | 10 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FINERENONE%22&limit=1 |
| APIXABAN | 5 mg | مرتين يوميًاا | 10 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22APIXABAN%22&limit=1 |
| RIVAROXABAN | 20 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22RIVAROXABAN%22&limit=1 |
| DABIGATRAN_ETEXILATE | 150 mg | مرتين يوميًاا | 300 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DABIGATRAN%22&limit=1 |
| EDOXABAN | 60 mg | مرة واحدة يوميًا | 60 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22EDOXABAN%22&limit=1 |
| TICAGRELOR | 90 mg | مرتين يوميًاا | 180 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TICAGRELOR%22&limit=1 |
| SIMVASTATIN | 20 mg | مرة واحدة يوميًا | 40 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22SIMVASTATIN%22&limit=1 |
| FLUVASTATIN | 40 mg | مرتين يوميًاا (أو ممتد الإطلاق مساءً) | 80 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FLUVASTATIN%22&limit=1 |
| PITAVASTATIN | 2 mg | مرة واحدة يوميًا | 4 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22PITAVASTATIN%22&limit=1 |
| EZETIMIBE | 10 mg | مرة واحدة يوميًا | 10 mg | https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22ZETIA%22&limit=1 |
| FENOFIBRATE | 145 mg | مرة واحدة يوميًا | 160 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FENOFIBRATE%22&limit=1 |
| DONEPEZIL | 5 mg | مرة واحدة يوميًا | 23 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DONEPEZIL%22&limit=1 |
| MEMANTINE | 5 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22MEMANTINE%22&limit=1 |
| RIVASTIGMINE | 1.5 mg | مرتين يوميًاا مع الطعام | 12 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22RIVASTIGMINE%22&limit=1 |
| ENTACAPONE | 200 mg | مع كل جرعة ليفودوبا | 1600 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ENTACAPONE%22&limit=1 |
| DULOXETINE | 30 mg | مرة واحدة يوميًا | 60 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DULOXETINE%22&limit=1 |
| VENLAFAXINE | 75 mg | مرة واحدة يوميًا | 225 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22VENLAFAXINE%22&limit=1 |
| DESVENLAFAXINE | 50 mg | مرة واحدة يوميًا | 50 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DESVENLAFAXINE%22&limit=1 |
| AGOMELATINE | 25 mg | مرة واحدة يوميًا | 50 mg | https://www.medicines.org.uk/emc/product/6564/smpc |
| VORTIOXETINE | 10 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22VORTIOXETINE%22&limit=1 |
| CLOMIPRAMINE | 25 mg | مرة واحدة يوميًا | 250 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22CLOMIPRAMINE%22&limit=1 |
| AMITRIPTYLINE | 25 mg | مرة واحدة يوميًا | 150 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22AMITRIPTYLINE%22&limit=1 |
| BUPROPION | 150 mg | مرة واحدة يوميًا | 300 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22BUPROPION%22&limit=1 |
| FLUVOXAMINE | 50 mg | مرة واحدة يوميًا | 300 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FLUVOXAMINE%22&limit=1 |
| CLOZAPINE | 12.5 mg | مرة واحدة يوميًا | 900 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22CLOZAPINE%22&limit=1 |
| PALIPERIDONE | 6 mg | مرة واحدة يوميًا | 12 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22PALIPERIDONE%22&limit=1 |
| AMISULPRIDE | 400 mg | مرة واحدة يوميًا | 1200 mg | https://bnf.nice.org.uk/drugs/amisulpride/ |
| LURASIDONE | 40 mg | مرة واحدة يوميًا | 160 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22LURASIDONE%22&limit=1 |
| CARIPRAZINE | 1.5 mg | مرة واحدة يوميًا | 6 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22CARIPRAZINE%22&limit=1 |
| BREXPIPRAZOLE | 1 mg | مرة واحدة يوميًا | 4 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22BREXPIPRAZOLE%22&limit=1 |
| OXCARBAZEPINE | 300 mg | مرتين يوميًاا | 2400 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22OXCARBAZEPINE%22&limit=1 |
| LACOSAMIDE | 50 mg | مرتين يوميًاا | 400 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22LACOSAMIDE%22&limit=1 |
| PERAMPANEL | 2 mg | مرة واحدة يوميًا | 12 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22PERAMPANEL%22&limit=1 |
| SALMETEROL | 50 mcg | مرتين يوميًاا | 100 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22SALMETEROL%22&limit=1 |
| FORMOTEROL | 12 mcg | مرتين يوميًاا | 48 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FORMOTEROL%22&limit=1 |
| BECLOMETHASONE | 200 mcg | مرتين يوميًاا | 800 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22BECLOMETHASONE%22&limit=1 |
| BUDESONIDE | 9 mg | مرة واحدة يوميًا | 9 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22BUDESONIDE%22&limit=1 |
| FLUTICASONE_PROPIONATE | 250 mcg | مرتين يوميًاا | 1000 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FLUTICASONE PROPIONATE%22&limit=1 |
| FLUTICASONE_FUROATE | 100 mcg | مرة واحدة يوميًا | 200 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FLUTICASONE FUROATE%22&limit=1 |
| FLUTICASONE | 250 mcg | مرتين يوميًاا | 1000 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FLUTICASONE%22&limit=1 |
| TIOTROPIUM_BROMIDE | 18 mcg | مرة واحدة يوميًا | 18 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TIOTROPIUM BROMIDE%22&limit=1 |
| ALENDRONATE_MONOSODIUM_TRIHYDR | 10 mg | مرة واحدة يوميًا | 10 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ALENDRONATE SODIUM%22&limit=1 |
| IBANDRONIC_ACID | 2.5 mg | مرة واحدة يوميًا | 2.5 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22IBANDRONATE%22&limit=1 |
| HYDROXYCHLOROQUINE | 200 mg | مرة واحدة يوميًا | 400 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22HYDROXYCHLOROQUINE%22&limit=1 |
| MESALAZINE | 1000 mg | مرتين يوميًاا | 4800 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22MESALAMINE%22&limit=1 |
| MYCOPHENOLATE_MOFETIL | 1000 mg | مرتين يوميًاا | 3000 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22MYCOPHENOLATE MOFETIL%22&limit=1 |
| MYCOPHENOLATE | 720 mg | مرتين يوميًاا | 1440 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22MYCOPHENOLIC ACID%22&limit=1 |
| TACROLIMUS_ORAL | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TACROLIMUS%22&limit=1 |
| CARBIMAZOLE | 15 mg | مرة واحدة يوميًا | 60 mg | https://bnf.nice.org.uk/drugs/carbimazole/ |
| TADALAFIL | 10 mg | عند الحاجة قبل الجماع (بحد مرة يوميًاا) | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TADALAFIL%22&limit=1 |
| VARDENAFIL | 10 mg | عند الحاجة قبل الجماع (بحد مرة يوميًاا) | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22VARDENAFIL%22&limit=1 |
| FINASTERIDE | 5 mg | مرة واحدة يوميًا | 5 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FINASTERIDE%22&limit=1 |
| FINASTERIDE 1 MG | 1 mg | مرة واحدة يوميًا | 1 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FINASTERIDE%22&limit=1 |
| DUTASTERIDE | 0.5 mg | مرة واحدة يوميًا | 0.5 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DUTASTERIDE%22&limit=1 |
| ALFUZOSIN | 10 mg | مرة واحدة يوميًا | 10 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ALFUZOSIN%22&limit=1 |
| SILODOSIN | 8 mg | مرة واحدة يوميًا | 8 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22SILODOSIN%22&limit=1 |
| SOLIFENACIN | 5 mg | مرة واحدة يوميًا | 10 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22SOLIFENACIN%22&limit=1 |
| TOLTERODINE | 4 mg | مرة واحدة يوميًا | 4 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TOLTERODINE%22&limit=1 |
| MIRABEGRON | 25 mg | مرة واحدة يوميًا | 50 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22MIRABEGRON%22&limit=1 |
| VARENICLINE | 1 mg | مرتين يوميًاا | 2 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22VARENICLINE%22&limit=1 |
| SACUBITRIL | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22SACUBITRIL%22&limit=1 |

## نصوص الاستخدام (usage_data.js)

أُضيف نص «الاستخدام» لهذه المواد وغيرها (115 مادة في هذه الدفعة)، وتظهر في بطاقة الدواء حتى بلا جرعة. المواد ذات الجرعة غير اليومية أو غير الفموية (حقن، أسبوعية، بخاخات حسب الحاجة) تحمل جرعتها الشائعة داخل نص الاستخدام.

# دفعة الأدوية المزمنة (batch 1) — 2026-12-05

كل ما يلي في ملف chronic_doses.js ويحمل نفس شارة المراجعة. بالغون فقط. الجرعة الظاهرة هي جرعة البدء الشائعة.

| المادة | الجرعة الشائعة | التكرار | الحد اليومي | المصدر |
|---|---|---|---|---|
| PIOGLITAZONE | 15 mg | مرة واحدة يوميًا | 45 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22PIOGLITAZONE%22&limit=1 |
| GLICLAZIDE | 30 mg | مرة واحدة يوميًا | 120 mg | https://bnf.nice.org.uk/drugs/Gliclazide/ |
| GLIBENCLAMIDE | 5 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22GLYBURIDE%22&limit=1 |
| SITAGLIPTIN | 100 mg | مرة واحدة يوميًا | 100 mg | https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22JANUVIA%22&limit=1 |
| VILDAGLIPTIN | 50 mg | مرتين يوميًاا | 100 mg | https://www.medicines.org.uk/emc/product/6225/smpc |
| LINAGLIPTIN | 5 mg | مرة واحدة يوميًا | 5 mg | https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22TRADJENTA%22&limit=1 |
| ALOGLIPTIN | 25 mg | مرة واحدة يوميًا | 25 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ALOGLIPTIN%22&limit=1 |
| EMPAGLIFLOZIN | 10 mg | مرة واحدة يوميًا | 25 mg | https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22JARDIANCE%22&limit=1 |
| REPAGLINIDE | 1 mg | ثلاث مرات يوميًاا قبل الوجبات | 16 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22REPAGLINIDE%22&limit=1 |
| INSULIN_GLARGINE | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_DETEMIR | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_DEGLUDEC | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_LISPRO | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_ASPART | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSU_ASPART | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_GLULISINE | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_NEUTRAL | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_ISOPHANE | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_NPH | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSULIN_PROTAMI | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| INSU_ASPART_PROTAM | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INSULIN GLARGINE%22&limit=1 |
| IRBESARTAN | 150 mg | مرة واحدة يوميًا | 300 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22IRBESARTAN%22&limit=1 |
| CANDESARTAN | 16 mg | مرة واحدة يوميًا | 32 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22CANDESARTAN%22&limit=1 |
| TELMISARTAN | 40 mg | مرة واحدة يوميًا | 80 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TELMISARTAN%22&limit=1 |
| OLMESARTAN | 20 mg | مرة واحدة يوميًا | 40 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22OLMESARTAN%22&limit=1 |
| AZILSARTAN | 80 mg | مرة واحدة يوميًا | 80 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22AZILSARTAN%22&limit=1 |
| RAMIPRIL | 5 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22RAMIPRIL%22&limit=1 |
| PERINDOPRIL | 4 mg | مرة واحدة يوميًا | 16 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22PERINDOPRIL%22&limit=1 |
| NIFEDIPINE | 30 mg | مرة واحدة يوميًا | 120 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22NIFEDIPINE%22&limit=1 |
| LERCANIDIPINE | 10 mg | مرة واحدة يوميًا | 20 mg | https://www.medicines.org.uk/emc/product/9878/smpc |
| CARVEDILOL | 6.25 mg | مرتين يوميًاا مع الطعام | 100 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22CARVEDILOL%22&limit=1 |
| NEBIVOLOL | 5 mg | مرة واحدة يوميًا | 40 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22NEBIVOLOL%22&limit=1 |
| DOXAZOSIN | 1 mg | مرة واحدة يوميًا | 16 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DOXAZOSIN%22&limit=1 |
| MOXONIDINE | 0.2 mg | مرة واحدة يوميًا | 0.6 mg | https://www.medicines.org.uk/emc/product/1170/smpc |
| METHYLDOPA | 250 mg | مرتين إلى ثلاث يوميًاا | 3000 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22METHYLDOPA%22&limit=1 |
| LABETALOL | 100 mg | مرتين يوميًاا | 2400 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22LABETALOL%22&limit=1 |
| INDAPAMIDE | 1.5 mg | مرة واحدة يوميًا | 5 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22INDAPAMIDE%22&limit=1 |
| HYDROCHLOROTHIAZID | 25 mg | مرة واحدة يوميًا | 50 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22HYDROCHLOROTHIAZIDE%22&limit=1 |
| ISOSORBIDE_DINITRATE | 20 mg | مرتين يوميًاا (مع فترة ليلية خالية منه) | 160 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ISOSORBIDE DINITRATE%22&limit=1 |
| TRIMETAZIDINE | 35 mg | مرتين يوميًاا مع الوجبات | 70 mg | https://myservier-me.com/wp-content/uploads/2023/05/Vastarel-MR-SmPC-03.2021-KSA.pdf |
| FINERENONE | 10 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FINERENONE%22&limit=1 |
| APIXABAN | 5 mg | مرتين يوميًاا | 10 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22APIXABAN%22&limit=1 |
| RIVAROXABAN | 20 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22RIVAROXABAN%22&limit=1 |
| DABIGATRAN_ETEXILATE | 150 mg | مرتين يوميًاا | 300 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DABIGATRAN%22&limit=1 |
| EDOXABAN | 60 mg | مرة واحدة يوميًا | 60 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22EDOXABAN%22&limit=1 |
| TICAGRELOR | 90 mg | مرتين يوميًاا | 180 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TICAGRELOR%22&limit=1 |
| SIMVASTATIN | 20 mg | مرة واحدة يوميًا | 40 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22SIMVASTATIN%22&limit=1 |
| FLUVASTATIN | 40 mg | مرتين يوميًاا (أو ممتد الإطلاق مساءً) | 80 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FLUVASTATIN%22&limit=1 |
| PITAVASTATIN | 2 mg | مرة واحدة يوميًا | 4 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22PITAVASTATIN%22&limit=1 |
| EZETIMIBE | 10 mg | مرة واحدة يوميًا | 10 mg | https://api.fda.gov/drug/label.json?search=openfda.brand_name:%22ZETIA%22&limit=1 |
| FENOFIBRATE | 145 mg | مرة واحدة يوميًا | 160 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FENOFIBRATE%22&limit=1 |
| DONEPEZIL | 5 mg | مرة واحدة يوميًا | 23 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DONEPEZIL%22&limit=1 |
| MEMANTINE | 5 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22MEMANTINE%22&limit=1 |
| RIVASTIGMINE | 1.5 mg | مرتين يوميًاا مع الطعام | 12 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22RIVASTIGMINE%22&limit=1 |
| ENTACAPONE | 200 mg | مع كل جرعة ليفودوبا | 1600 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ENTACAPONE%22&limit=1 |
| DULOXETINE | 30 mg | مرة واحدة يوميًا | 60 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DULOXETINE%22&limit=1 |
| VENLAFAXINE | 75 mg | مرة واحدة يوميًا | 225 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22VENLAFAXINE%22&limit=1 |
| DESVENLAFAXINE | 50 mg | مرة واحدة يوميًا | 50 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DESVENLAFAXINE%22&limit=1 |
| AGOMELATINE | 25 mg | مرة واحدة يوميًا | 50 mg | https://www.medicines.org.uk/emc/product/6564/smpc |
| VORTIOXETINE | 10 mg | مرة واحدة يوميًا | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22VORTIOXETINE%22&limit=1 |
| CLOMIPRAMINE | 25 mg | مرة واحدة يوميًا | 250 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22CLOMIPRAMINE%22&limit=1 |
| AMITRIPTYLINE | 25 mg | مرة واحدة يوميًا | 150 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22AMITRIPTYLINE%22&limit=1 |
| BUPROPION | 150 mg | مرة واحدة يوميًا | 300 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22BUPROPION%22&limit=1 |
| FLUVOXAMINE | 50 mg | مرة واحدة يوميًا | 300 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FLUVOXAMINE%22&limit=1 |
| CLOZAPINE | 12.5 mg | مرة واحدة يوميًا | 900 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22CLOZAPINE%22&limit=1 |
| PALIPERIDONE | 6 mg | مرة واحدة يوميًا | 12 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22PALIPERIDONE%22&limit=1 |
| AMISULPRIDE | 400 mg | مرة واحدة يوميًا | 1200 mg | https://bnf.nice.org.uk/drugs/amisulpride/ |
| LURASIDONE | 40 mg | مرة واحدة يوميًا | 160 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22LURASIDONE%22&limit=1 |
| CARIPRAZINE | 1.5 mg | مرة واحدة يوميًا | 6 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22CARIPRAZINE%22&limit=1 |
| BREXPIPRAZOLE | 1 mg | مرة واحدة يوميًا | 4 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22BREXPIPRAZOLE%22&limit=1 |
| OXCARBAZEPINE | 300 mg | مرتين يوميًاا | 2400 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22OXCARBAZEPINE%22&limit=1 |
| LACOSAMIDE | 50 mg | مرتين يوميًاا | 400 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22LACOSAMIDE%22&limit=1 |
| PERAMPANEL | 2 mg | مرة واحدة يوميًا | 12 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22PERAMPANEL%22&limit=1 |
| SALMETEROL | 50 mcg | مرتين يوميًاا | 100 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22SALMETEROL%22&limit=1 |
| FORMOTEROL | 12 mcg | مرتين يوميًاا | 48 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FORMOTEROL%22&limit=1 |
| BECLOMETHASONE | 200 mcg | مرتين يوميًاا | 800 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22BECLOMETHASONE%22&limit=1 |
| BUDESONIDE | 9 mg | مرة واحدة يوميًا | 9 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22BUDESONIDE%22&limit=1 |
| FLUTICASONE_PROPIONATE | 250 mcg | مرتين يوميًاا | 1000 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FLUTICASONE PROPIONATE%22&limit=1 |
| FLUTICASONE_FUROATE | 100 mcg | مرة واحدة يوميًا | 200 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FLUTICASONE FUROATE%22&limit=1 |
| FLUTICASONE | 250 mcg | مرتين يوميًاا | 1000 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FLUTICASONE%22&limit=1 |
| TIOTROPIUM_BROMIDE | 18 mcg | مرة واحدة يوميًا | 18 mcg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TIOTROPIUM BROMIDE%22&limit=1 |
| ALENDRONATE_MONOSODIUM_TRIHYDR | 10 mg | مرة واحدة يوميًا | 10 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ALENDRONATE SODIUM%22&limit=1 |
| IBANDRONIC_ACID | 2.5 mg | مرة واحدة يوميًا | 2.5 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22IBANDRONATE%22&limit=1 |
| HYDROXYCHLOROQUINE | 200 mg | مرة واحدة يوميًا | 400 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22HYDROXYCHLOROQUINE%22&limit=1 |
| MESALAZINE | 1000 mg | مرتين يوميًاا | 4800 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22MESALAMINE%22&limit=1 |
| MYCOPHENOLATE_MOFETIL | 1000 mg | مرتين يوميًاا | 3000 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22MYCOPHENOLATE MOFETIL%22&limit=1 |
| MYCOPHENOLATE | 720 mg | مرتين يوميًاا | 1440 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22MYCOPHENOLIC ACID%22&limit=1 |
| TACROLIMUS_ORAL | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TACROLIMUS%22&limit=1 |
| CARBIMAZOLE | 15 mg | مرة واحدة يوميًا | 60 mg | https://bnf.nice.org.uk/drugs/carbimazole/ |
| TADALAFIL | 10 mg | عند الحاجة قبل الجماع (بحد مرة يوميًاا) | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TADALAFIL%22&limit=1 |
| VARDENAFIL | 10 mg | عند الحاجة قبل الجماع (بحد مرة يوميًاا) | 20 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22VARDENAFIL%22&limit=1 |
| FINASTERIDE | 5 mg | مرة واحدة يوميًا | 5 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FINASTERIDE%22&limit=1 |
| FINASTERIDE 1 MG | 1 mg | مرة واحدة يوميًا | 1 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22FINASTERIDE%22&limit=1 |
| DUTASTERIDE | 0.5 mg | مرة واحدة يوميًا | 0.5 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22DUTASTERIDE%22&limit=1 |
| ALFUZOSIN | 10 mg | مرة واحدة يوميًا | 10 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22ALFUZOSIN%22&limit=1 |
| SILODOSIN | 8 mg | مرة واحدة يوميًا | 8 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22SILODOSIN%22&limit=1 |
| SOLIFENACIN | 5 mg | مرة واحدة يوميًا | 10 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22SOLIFENACIN%22&limit=1 |
| TOLTERODINE | 4 mg | مرة واحدة يوميًا | 4 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22TOLTERODINE%22&limit=1 |
| MIRABEGRON | 25 mg | مرة واحدة يوميًا | 50 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22MIRABEGRON%22&limit=1 |
| VARENICLINE | 1 mg | مرتين يوميًاا | 2 mg | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22VARENICLINE%22&limit=1 |
| SACUBITRIL | لا تُحسب آليًا (فردية) | مرة واحدة يوميًا | — | https://api.fda.gov/drug/label.json?search=openfda.generic_name:%22SACUBITRIL%22&limit=1 |

## نصوص الاستخدام (usage_data.js)

أُضيف نص «الاستخدام» لـ 115 مادة في هذه الدفعة، ويظهر في بطاقة الدواء حتى بلا جرعة. المواد ذات الجرعات غير اليومية أو غير الفموية (حقن، أسبوعية، بخاخات) تحمل جرعتها الشائعة داخل نص الاستخدام.
