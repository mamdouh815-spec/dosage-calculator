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
