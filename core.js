/* Offline dosage and interaction engine — pure client-side JavaScript. */
(function (root) {
  "use strict";

  const DATA = root.__DOSAGE_DATA__;
  if (!DATA) throw new Error("data.js must be loaded before core.js");

  const DOSE_RULES = DATA.doseRules;
  const INTERACTION_RULES = DATA.interactionRules;
  const PRETTY = DATA.pretty;
  const AR_NAMES = DATA.arabicNames;
  const CLASS = Object.fromEntries(
    Object.entries(DATA.classMembers).map(([key, values]) => [key, new Set(values)])
  );
  const SEVERITY_RANK = DATA.severityRank;
  const SEVERITY_LABELS = DATA.severityLabels;
  const SYSTEMIC = new Set(DATA.systemicForms);
  const EXCLUDED_FROM_DDI = new Set(["TOPICAL", "EYE", "EAR", "NASAL"]);

  // DDInter-derived pair table (optional file ddi_data.js)
  const DDI = root.__DDI__ || null;
  const DDI_SEV = { 4: "major", 3: "moderate", 2: "minor" };
  const DDI_WHY = root.__DDI_WHY__ || null;
  const DDI_MAP = new Map();
  const DDI_NAMES = new Set();
  const DDI_PARTNERS = new Map();
  if (DDI) {
    for (const [i, j, sev] of DDI.pairs) {
      const x = DDI.names[i];
      const y = DDI.names[j];
      DDI_MAP.set([x, y].sort().join("\u0000"), sev);
      DDI_NAMES.add(x);
      DDI_NAMES.add(y);
      if (!DDI_PARTNERS.has(x)) DDI_PARTNERS.set(x, []);
      if (!DDI_PARTNERS.has(y)) DDI_PARTNERS.set(y, []);
      DDI_PARTNERS.get(x).push([y, sev]);
      DDI_PARTNERS.get(y).push([x, sev]);
    }
    for (const n of DDI.names) DDI_NAMES.add(n);
  }
  const DDI_TEXT = {
    major: ["تداخل خطير مسجّل في المراجع.", "تجنّب الجمع ما أمكن، أو راجع الطبيب أو الصيدلي وراقب المريض عن قرب."],
    moderate: ["تداخل متوسط مسجّل في المراجع.", "قد يلزم تعديل الجرعة أو المتابعة. راجع الصيدلي أو الطبيب."],
    minor: ["تداخل بسيط مسجّل في المراجع.", "الأثر محدود غالبًا. تابع الأعراض."],
  };
  function ddiHit(x, y, sev, medsByIngredient) {
    const severity = DDI_SEV[sev];
    const t = DDI_TEXT[severity];
    const ingredients = [x, y].sort();
    let why = "";
    if (DDI_WHY && DDI) {
      const a = DDI.names.indexOf(x), b = DDI.names.indexOf(y);
      const cat = DDI_WHY.pairs[Math.min(a, b) + "," + Math.max(a, b)];
      if (cat !== undefined) why = DDI_WHY.cats[cat];
    }
    return {
      severity,
      titleAr: "تداخل دوائي مسجّل (DDInter) - تحتاج مراجعة",
      mechanismAr: why,
      effectAr: t[0],
      managementAr: t[1] + " التفاصيل في مرجع مثل Lexicomp أو Medscape.",
      ingredients,
      products: medsByIngredient ? productsFor(medsByIngredient, ingredients) : {},
      kind: medsByIngredient ? "pair" : "reference",
      source: "DDInter 2.0",
    };
  }
  // ingredients that have at least one rule or DDInter entry
  const RULE_COVERED = new Set();
  for (const rule of INTERACTION_RULES) {
    for (const tok of [rule.a, rule.b]) {
      if (String(tok).startsWith("@")) {
        for (const m of CLASS[tok] || []) RULE_COVERED.add(m);
      } else RULE_COVERED.add(tok);
    }
  }
  function isCovered(ingredient) {
    return RULE_COVERED.has(ingredient) || DDI_NAMES.has(ingredient);
  }
  const COMBO_KEYS = new Set(DATA.combinationKeys);
  const AMOX_LABEL_CONC = DATA.amoxLabelConc;
  const AMOX_PER_5ML = DATA.amoxPer5ml;
  const AMOX_TAB_STRENGTH = DATA.amoxTabStrength;
  const DROPS_CONC = DATA.dropsConc;
  const HIGH_RISK_COMBOS = DATA.highRiskCombos;

  const SEV_ORDER = ["contraindicated", "major", "moderate", "minor", "duplicate"];

  // ------------------------------------------------------------------ utils
  function cleanText(value) {
    return String(value == null ? "" : value)
      .replace(/\uFFFD/g, "")
      .replace(/[\u00ae\u00a9]/g, "")
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  function normalizeSearch(value) {
    let text = cleanText(value).toLowerCase();
    text = text.replace(/[\u064b-\u065f\u0670\u0640]/g, "");
    text = text
      .replace(/أ/g, "ا")
      .replace(/إ/g, "ا")
      .replace(/آ/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي");
    return text
      .replace(/[^0-9a-z\u0600-\u06ff]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function num(value) {
    if (value == null || value === "") return null;
    const n = parseFloat(String(value).replace(",", "."));
    return Number.isFinite(n) ? n : null;
  }

  function fmt(value) {
    if (value == null || !Number.isFinite(Number(value))) return "—";
    const rounded = Math.round(Number(value) * 100) / 100;
    return String(rounded);
  }

  function roundTo(value, digits) {
    const factor = Math.pow(10, digits);
    return Math.round((value + Number.EPSILON) * factor) / factor;
  }

  function mapGet(object, key) {
    if (object[key] != null) return object[key];
    const target = Number(key);
    for (const candidate of Object.keys(object)) {
      if (Number(candidate) === target) return object[candidate];
    }
    return null;
  }

  function pretty(key) {
    return PRETTY[key] || String(key || "")
      .toLowerCase()
      .split(" ")
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  function arName(key) {
    return AR_NAMES[key] || pretty(key);
  }

  function prettyCombo(keys) {
    return (keys || []).map(pretty).join(" + ");
  }

  // --------------------------------------------------------------- strength
  function parseStrength(description) {
    const text = cleanText(description);
    const micro = text.match(/(\d+(?:[.,]\d+)?)\s*(?:\uFFFD|MIC)\s*\/?\s*G\b/i);
    if (micro) return { value: num(micro[1]), unit: "MCG" };

    const match = text.match(/(\d+(?:[.,]\d+)?)\s*(MG|MCG|G|GM|IU|UNITS?|UNITES?|%)\b/i);
    if (!match) {
      const combo = text.match(/\b(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\b/);
      return combo
        ? { value: null, unit: `${combo[1]}/${combo[2]}` }
        : { value: null, unit: "" };
    }
    let unit = match[2].toUpperCase();
    unit = { GM: "G", UNIT: "IU", UNITS: "IU", UNITES: "IU" }[unit] || unit;
    return { value: num(match[1]), unit };
  }

  function strengthInUnit(value, fromUnit, toUnit) {
    const from = String(fromUnit || "").toUpperCase();
    const to = String(toUnit || "").toUpperCase();
    if (from === to) return value;
    if (to === "MG" && (from === "G" || from === "GM")) return value * 1000;
    if (to === "MG" && from === "MCG") return value / 1000;
    if (to === "MCG" && from === "MG") return value * 1000;
    if (to === "MCG" && (from === "G" || from === "GM")) return value * 1000000;
    return null;
  }

  function parseConcentration(description, ingredient) {
    const text = cleanText(description);
    if (ingredient === "AMOXICILLIN/CLAVULANATE") {
      let amount = parseStrength(text).value;
      if (mapGet(AMOX_LABEL_CONC, amount) == null) {
        const found = text.match(/\b(156|228|312|457|600|642[.,]9)\b/);
        amount = found ? num(found[1]) : null;
      }
      if (mapGet(AMOX_LABEL_CONC, amount) != null) {
        const amox = mapGet(AMOX_PER_5ML, amount) != null
          ? mapGet(AMOX_PER_5ML, amount)
          : amount;
        return {
          mgPerMl: mapGet(AMOX_LABEL_CONC, amount),
          display: `${fmt(amox)} mg amox / 5 mL`,
          source: "inferred",
        };
      }
    }

    if (ingredient === "AMOXICILLIN") {
      const amount = parseStrength(text).value;
      if ([125, 250, 400].includes(amount)) {
        return {
          mgPerMl: amount / 5,
          display: `${fmt(amount)} mg / 5 mL`,
          source: "inferred",
        };
      }
    }

    const patterns = [
      /(\d+(?:[.,]\d+)?)\s*(MG|MCG|G)\s*\/\s*(\d+(?:[.,]\d+)?)?\s*M[L1]\b/i,
      /(\d+(?:[.,]\d+)?)\s*(MG|MCG|G)\s+(?:PER\s+)?(\d+(?:[.,]\d+)?)\s*M[L1]\b/i,
    ];
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (!match) continue;
      const amount = num(match[1]);
      const unit = match[2].toUpperCase();
      const volume = match[3] ? num(match[3]) : 1;
      if (!amount || !volume || volume <= 0 || volume > 30) continue;
      const mg = strengthInUnit(amount, unit, "MG");
      if (!mg) continue;
      return {
        mgPerMl: mg / volume,
        display: `${fmt(amount)} ${unit.toLowerCase()} / ${fmt(volume)} mL`,
        source: "label",
      };
    }

    const pct = text.match(/(\d+(?:\.\d+)?)\s*%\s*(?:W\/V)?/i);
    if (pct) {
      const value = num(pct[1]);
      if (value > 0 && value <= 50) {
        return { mgPerMl: value * 10, display: `${fmt(value)}% w/v`, source: "label" };
      }
    }
    return null;
  }

  // ----------------------------------------------------------------- weight
  function estimateWeight(ageMonths, sex) {
    const table = String(sex || "").toLowerCase().startsWith("f")
      ? DATA.weightGirls
      : DATA.weightBoys;
    const age = Math.max(0, Math.min(Number(ageMonths) || 0, 216));
    let index = 0;
    for (let i = 0; i < table.length; i += 1) {
      if (table[i][0] <= age) index = i;
      else break;
    }
    index = Math.max(0, Math.min(index, table.length - 2));
    const [m0, w0] = table[index];
    const [m1, w1] = table[index + 1];
    const value = m1 === m0 ? w0 : w0 + ((w1 - w0) * (age - m0)) / (m1 - m0);
    return roundTo(value, 1);
  }

  const WORDS_1_10 = {
    1: "واحد", 2: "اثنان", 3: "ثلاثة", 4: "أربعة", 5: "خمسة",
    6: "ستة", 7: "سبعة", 8: "ثمانية", 9: "تسعة", 10: "عشرة",
  };
  const WORDS_11_19 = {
    11: "أحد عشر", 12: "اثنا عشر", 13: "ثلاثة عشر", 14: "أربعة عشر",
    15: "خمسة عشر", 16: "ستة عشر", 17: "سبعة عشر", 18: "ثمانية عشر",
    19: "تسعة عشر",
  };
  const YEAR_WORDS = {
    3: "ثلاث", 4: "أربع", 5: "خمس", 6: "ست", 7: "سبع",
    8: "ثمان", 9: "تسع", 10: "عشر",
  };

  function arNumber(n) {
    n = Math.trunc(Number(n) || 0);
    if (n === 0) return "صفر";
    if (WORDS_1_10[n]) return WORDS_1_10[n];
    if (WORDS_11_19[n]) return WORDS_11_19[n];
    if (n < 100) {
      const tens = {
        2: "عشرون", 3: "ثلاثون", 4: "أربعون", 5: "خمسون",
        6: "ستون", 7: "سبعون", 8: "ثمانون", 9: "تسعون",
      };
      const t = Math.floor(n / 10);
      const u = n % 10;
      return u === 0 ? tens[t] : `${WORDS_1_10[u]} و${tens[t]}`;
    }
    return String(n);
  }

  function arAge(months) {
    if (months == null) return "غير محدد";
    months = Math.trunc(Number(months));
    if (months <= 0) return "أقل من شهر";
    if (months < 12) {
      if (months === 1) return "شهر واحد";
      if (months === 2) return "شهران";
      return `${arNumber(months)} أشهر`;
    }
    const years = Math.floor(months / 12);
    const rem = months % 12;
    let base;
    if (years === 1) base = "سنة واحدة";
    else if (years === 2) base = "سنتان";
    else if (YEAR_WORDS[years]) base = `${YEAR_WORDS[years]} سنوات`;
    else base = `${arNumber(years)} عامًا`;
    if (rem === 0) return base;
    if (rem === 1) return `${base} وشهر`;
    if (rem === 2) return `${base} وشهران`;
    return `${base} و${arNumber(rem)} أشهر`;
  }

  function usedWeight(patient) {
    if (patient && patient.weight != null && patient.weight > 0) {
      return { weight: patient.weight, source: "measured" };
    }
    if (patient && patient.ageMonths != null) {
      return {
        weight: estimateWeight(patient.ageMonths, patient.sex),
        source: "estimated",
      };
    }
    return { weight: null, source: "none" };
  }

  function isAdult(patient, weight) {
    if (patient && patient.ageMonths != null) return patient.ageMonths >= 216;
    return weight != null && weight >= 50;
  }

  // ------------------------------------------------------------- dose rules
  function resolveDoseKey(medicine) {
    const comps = new Set(medicine.ingredients || []);
    if (comps.has("AMOXICILLIN") && comps.has("CLAVULANIC ACID")) {
      return "AMOXICILLIN/CLAVULANATE";
    }
    if (comps.has("TRIMETHOPRIM") && comps.has("SULFAMETHOXAZOLE")) {
      return "TRIMETHOPRIM/SULFAMETHOXAZOLE";
    }
    for (const ingredient of medicine.ingredients || []) {
      if (DOSE_RULES[ingredient]) return ingredient;
    }
    return (medicine.ingredients || ["UNKNOWN"])[0] || "UNKNOWN";
  }

  function getRule(medicine, key) {
    const candidates = DOSE_RULES[key] || [];
    const description = String(medicine.description || "").toUpperCase();
    for (const rule of candidates) {
      if (rule.forms && rule.forms.length && !rule.forms.includes(medicine.form)) {
        continue;
      }
      if (
        rule.route_keywords &&
        rule.route_keywords.length &&
        !rule.route_keywords.some((word) => description.includes(word))
      ) {
        continue;
      }
      return rule;
    }
    return null;
  }

  function frequencyFor(doses) {
    return {
      1: "مرة واحدة يوميًا",
      2: "مرتان يوميًا",
      3: "ثلاث مرات يوميًا",
      4: "أربع مرات يوميًا",
      5: "خمس مرات يوميًا",
      6: "ست مرات يوميًا",
    }[doses] || `${doses} مرات يوميًا`;
  }

  function roundDose(value, unit) {
    if (unit === "mcg") return value < 10 ? roundTo(value, 1) : Math.round(value);
    if (value < 1) return roundTo(value, 2);
    if (value < 100) return roundTo(value, 1);
    return Math.round(value);
  }

  function medicineStrengthIn(medicine, unit) {
    if (medicine.strength == null || !medicine.strength_unit) return null;
    return strengthInUnit(medicine.strength, medicine.strength_unit, unit);
  }

  function fillConcentration(result, medicine, key, unit, override) {
    if (medicine.form !== "LIQUID") return;

    if (override != null && override > 0) {
      result.concentration = override;
      result.concentrationDisplay = `${fmt(override)} ${unit}/mL`;
      result.concentrationSource = "manual";
      return;
    }

    const parsed = parseConcentration(medicine.description, key);
    if (parsed && parsed.mgPerMl != null) {
      const converted = strengthInUnit(parsed.mgPerMl, "MG", unit);
      if (converted != null) {
        result.concentration = converted;
        result.concentrationDisplay = parsed.display;
        result.concentrationSource = parsed.source || "label";
        return;
      }
    }

    if (String(medicine.description || "").toUpperCase().includes("DROP")) {
      const drops = DROPS_CONC[key];
      if (drops != null) {
        const converted = strengthInUnit(drops, "MG", unit);
        if (converted != null) {
          result.concentration = converted;
          result.concentrationDisplay = `${fmt(drops)} mg/mL`;
          result.concentrationSource = "standard";
        }
      }
      return;
    }

    const rule = result.rule;
    if (rule && rule.conc_mg_ml) {
      const converted = strengthInUnit(rule.conc_mg_ml, "MG", unit);
      if (converted != null) {
        result.concentration = converted;
        result.concentrationDisplay = `${fmt(rule.conc_mg_ml)} mg/mL`;
        result.concentrationSource = "standard";
      }
    }
  }

  function ruleLine(result) {
    const rule = result.rule;
    if (!rule) return "";
    if (rule.age_bands && rule.age_bands.length) {
      return rule.age_bands.some((band) => band.per_kg != null)
        ? "جرعة حسب الوزن والعمر"
        : "جرعة ثابتة حسب العمر";
    }
    if (rule.weight_bands && rule.weight_bands.length) return "جرعة حسب فئة الوزن";
    if (rule.mg_per_kg_dose != null) {
      return `${fmt(rule.mg_per_kg_dose)} ${result.unit}/kg/dose`;
    }
    return "—";
  }

  function decorate(result) {
    result.ok = (result.status === "ok" || result.status === "adult") && result.dose != null;
    result.doseText = result.dose != null ? `${fmt(result.dose)} ${result.unit}` : "—";
    result.volumeText = result.volumeMl != null ? `${fmt(result.volumeMl)} mL` : "—";
    result.dailyText = result.dailyDose != null ? `${fmt(result.dailyDose)} ${result.unit}` : "—";
    result.unitsText = result.units != null
      ? `${fmt(result.units)} ${result.unitLabelEn || ""}`.trim()
      : "—";
    result.ruleLine = ruleLine(result);
    return result;
  }

  function calculate(medicine, patient, override) {
    const key = resolveDoseKey(medicine);
    const rule = getRule(medicine, key);

    if (!SYSTEMIC.has(medicine.form)) {
      if (!(medicine.form === "INHALER" && rule)) {
        return decorate({
          status: "non_systemic",
          medicine,
          ingredientKey: key,
          messages: [],
          unit: "mg",
        });
      }
    }

    if (!rule) {
      return decorate({
        status: "no_rule",
        medicine,
        ingredientKey: key,
        messages: [],
        unit: "mg",
      });
    }

    const used = usedWeight(patient);
    const weight = used.weight;
    const age = patient ? patient.ageMonths : null;
    const adult = isAdult(patient, weight);
    const unit = rule.unit || "mg";

    const result = {
      status: "ok",
      medicine,
      ingredientKey: key,
      rule,
      weight,
      weightSource: used.source,
      ageMonths: age,
      isAdult: adult,
      unit,
      dosesPerDay: rule.doses_per_day,
      frequencyAr: rule.frequency_ar,
      maxSingle: rule.max_single,
      maxDaily: rule.max_daily,
      basisAr: "",
      dose: null,
      dailyDose: null,
      volumeMl: null,
      concentration: null,
      concentrationDisplay: "",
      concentrationSource: "none",
      units: null,
      unitLabelAr: DATA.formUnitsAr[medicine.form] || "",
      unitLabelEn: DATA.formUnitsEn[medicine.form] || "",
      cappedSingle: false,
      cappedDaily: false,
      isCombination: (medicine.ingredients || []).length > 1 && !COMBO_KEYS.has(key),
      messages: [],
    };

    if (rule.held) {
      result.status = "held";
      result.messages.push(rule.notes_ar);
      return decorate(result);
    }
    if (rule.no_auto) {
      result.status = "no_auto";
      result.messages.push("دواء عالي الخطورة: لا تُحسب جرعته تلقائيًا. راجع البروتوكول والمختص.");
      if (rule.notes_ar) result.messages.push(rule.notes_ar);
      return decorate(result);
    }

    if (rule.adult_only && !adult) {
      result.status = "age_limit";
      result.messages.push("هذا الدواء مخصص للبالغين فقط ولا يُستخدم للأطفال.");
      if (rule.notes_ar) result.messages.push(rule.notes_ar);
      return decorate(result);
    }

    if (age != null && age < rule.min_age_months) {
      result.status = "age_limit";
      result.messages.push(`غير موصى به لمن هم أقل من ${arAge(rule.min_age_months)}.`);
      if (rule.notes_ar) result.messages.push(rule.notes_ar);
      return decorate(result);
    }

    if (weight != null && weight < rule.min_weight_kg) {
      result.status = "weight_limit";
      result.messages.push("وزن المريض أقل من الحد الأدنى المسموح لهذا الدواء.");
      return decorate(result);
    }

    let dose = null;
    let doses = rule.doses_per_day;
    const adultPath = adult && rule.adult_dose != null && !(rule.age_bands && rule.age_bands.length);

    if (rule.age_bands && rule.age_bands.length) {
      if (age == null) {
        result.status = "need_age";
        fillConcentration(result, medicine, key, unit, override);
        return decorate(result);
      }
      let band = null;
      for (const candidate of rule.age_bands) {
        if (candidate.min_months <= age && age < candidate.max_months) {
          band = candidate;
          break;
        }
      }
      if (!band) {
        const last = rule.age_bands[rule.age_bands.length - 1];
        band = age >= last.max_months ? last : rule.age_bands[0];
      }
      if (band.max_single != null) result.maxSingle = band.max_single;
      if (band.doses_per_day != null) doses = band.doses_per_day;
      if (band.per_kg != null) {
        if (weight == null) {
          result.status = "need_weight";
          return decorate(result);
        }
        dose = band.per_kg * weight;
        result.basisAr = "حسب الوزن والعمر";
      } else {
        dose = band.dose;
        result.basisAr = "جرعة ثابتة حسب العمر";
      }
    } else if (rule.weight_bands && rule.weight_bands.length) {
      if (weight == null) {
        result.status = "need_weight";
        return decorate(result);
      }
      let band = rule.weight_bands[rule.weight_bands.length - 1];
      for (const candidate of rule.weight_bands) {
        if (candidate.min_kg <= weight && weight < candidate.max_kg) {
          band = candidate;
          break;
        }
      }
      dose = band.dose;
      result.basisAr = "جرعة حسب فئة الوزن";
      if (band.max_single != null) result.maxSingle = band.max_single;
      if (band.doses_per_day != null) doses = band.doses_per_day;
    } else if (adultPath) {
      dose = rule.adult_dose;
      doses = rule.adult_doses_per_day || rule.doses_per_day;
      result.basisAr = "جرعة البالغين";
      if (rule.adult_max_daily != null) result.maxDaily = rule.adult_max_daily;
    } else {
      if (weight == null) {
        result.status = "need_weight";
        fillConcentration(result, medicine, key, unit, override);
        return decorate(result);
      }
      if (rule.mg_per_kg_dose == null) {
        result.status = "no_rule";
        return decorate(result);
      }
      dose = rule.mg_per_kg_dose * weight;
      result.basisAr = "حسب الوزن";
      if (rule.min_single != null && dose < rule.min_single) {
        dose = rule.min_single;
        result.messages.push("تم رفع الجرعة إلى الحد الأدنى المعتمد.");
      }
    }

    if (dose == null) {
      result.status = "no_rule";
      return decorate(result);
    }

    if (rule.min_single != null && dose < rule.min_single) {
      dose = rule.min_single;
      result.messages.push("تم رفع الجرعة إلى الحد الأدنى المعتمد.");
    }

    if (result.maxSingle != null && dose > result.maxSingle) {
      dose = result.maxSingle;
      result.cappedSingle = true;
      result.messages.push("تم الوصول إلى الحد الأقصى للجرعة الواحدة.");
    }

    dose = roundDose(dose, unit);
    let daily = dose * doses;

    let dailyCap = result.maxDaily;
    if (rule.max_daily_per_kg != null && weight != null) {
      const weightCap = rule.max_daily_per_kg * weight;
      if (dailyCap == null || weightCap < dailyCap) dailyCap = weightCap;
    }
    if (dailyCap != null && daily > dailyCap * 1.0001) {
      daily = dailyCap;
      dose = roundDose(dailyCap / doses, unit);
      result.cappedDaily = true;
      result.messages.push("تم الوصول إلى الحد الأقصى اليومي للجرعة.");
    }

    result.dose = dose;
    result.dailyDose = roundTo(daily, unit === "mcg" ? 1 : 2);
    result.dosesPerDay = doses;
    result.frequencyAr = doses === rule.doses_per_day ? rule.frequency_ar : frequencyFor(doses);
    if (result.maxDaily == null) result.maxDaily = dailyCap;

    fillConcentration(result, medicine, key, unit, override);

    if (result.isCombination) {
      result.volumeMl = null;
      result.units = null;
      result.messages.push(
        "منتج مركّب: الجرعة معروضة على المكوّن الأساسي فقط، ولا يُحسب الحجم " +
        "أو عدد الوحدات تلقائيًا. استخدم قوة المكوّن المطلوب من العبوة."
      );
    } else if (medicine.form === "INHALER") {
      result.volumeMl = null;
      result.units = null;
    } else if (medicine.form === "LIQUID") {
      if (result.concentration != null && result.concentration > 0) {
        result.volumeMl = roundTo(dose / result.concentration, 2);
      } else {
        result.status = "need_conc";
      }
    } else {
      let strength = medicineStrengthIn(medicine, unit);
      if (
        strength &&
        key === "AMOXICILLIN/CLAVULANATE" &&
        ["MG", "G"].includes(String(medicine.strength_unit || "").toUpperCase())
      ) {
        const mapped = mapGet(AMOX_TAB_STRENGTH, Math.round(strength));
        strength = mapped != null ? mapped : roundTo(strength * 0.8, 1);
      }
      if (strength && strength > 0) {
        result.units = roundTo(dose / strength, 2);
        if (medicine.form === "SOLID" && result.units > 12) {
          result.units = null;
          result.messages.push(
            "قوة الوحدة المدخلة لا تتوافق مع الجرعة المحسوبة. تحقق من " +
            "تركيز العبوة أو اختر شكلًا دوائيًا أنسب."
          );
        }
        if (medicine.form === "SOLID" && result.units != null) {
          const quarters = result.units * 4;
          if (Math.abs(quarters - Math.round(quarters)) > 0.2) {
            result.messages.push(
              "الجرعة لا تعادل عددًا صحيحًا من الأقراص أو الكبسولات. " +
              "اختر تركيزًا أنسب أو راجع الطبيب قبل التقسيم."
            );
          }
        }
        if (medicine.form === "SUPPOSITORY" && result.units != null && result.units > 1.01) {
          result.messages.push("الجرعة تتطلب أكثر من لبوسة واحدة. راجع الطبيب قبل الاستخدام.");
        }
      }
    }

    if (result.weightSource === "estimated") {
      result.messages.push(
        "الوزن مقدّر من العمر باستخدام وسيط النمو. يُفضل إدخال الوزن الفعلي."
      );
    }
    if (rule.min_age_months > 0) {
      result.messages.push(`العمر الأدنى المعتمد: ${arAge(rule.min_age_months)}.`);
    }
    if (rule.high_alert) {
      result.messages.push("دواء عالي الخطورة: يتطلب إشراف مختص ومراجعة الجرعة.");
    }
    for (const [component, note] of Object.entries(HIGH_RISK_COMBOS)) {
      if ((medicine.ingredients || []).includes(component) && component !== key) {
        result.messages.push(note);
      }
    }
    if (key === "IRON" && medicine.form === "LIQUID") {
      result.messages.push("تأكد أن تركيز العبوة يمثل الحديد العنصري وليس وزن ملح الحديد.");
    }
    if (rule.notes_ar) result.messages.push(rule.notes_ar);

    return decorate(result);
  }

  // --------------------------------------------------------- interactions
  function medOf(item) {
    return item && item.medicine ? item.medicine : item;
  }

  function productsFor(medsByIngredient, ingredients) {
    const products = {};
    for (const ingredient of ingredients) {
      const names = [];
      for (const medicine of medsByIngredient.get(ingredient) || []) {
        const name = (medicine.brand || "").trim() || medicine.description;
        if (name && !names.includes(name)) names.push(name);
      }
      products[ingredient] = names;
    }
    return products;
  }

  function hitFromRule(rule, x, y, severity, kind, medsByIngredient) {
    const ingredients = [x, y].sort();
    return {
      severity: severity || rule.severity,
      titleAr: rule.title_ar,
      mechanismAr: rule.mechanism_ar,
      effectAr: rule.effect_ar,
      managementAr: rule.management_ar,
      ingredients,
      products: medsByIngredient ? productsFor(medsByIngredient, ingredients) : {},
      kind: kind || "pair",
    };
  }

  function check(selected) {
    const medsByIngredient = new Map();
    for (const item of selected || []) {
      const medicine = medOf(item);
      if (!medicine || EXCLUDED_FROM_DDI.has(medicine.form)) continue;
      for (const ingredient of medicine.ingredients || []) {
        if (!ingredient || ingredient === "UNKNOWN") continue;
        if (!medsByIngredient.has(ingredient)) medsByIngredient.set(ingredient, []);
        medsByIngredient.get(ingredient).push(medicine);
      }
    }

    const present = new Set(medsByIngredient.keys());
    const report = {
      hits: [],
      checkedIngredients: present.size,
      maxSeverity: null,
      clinicalCount: 0,
      counts: {},
    };
    if (!present.size) return report;

    const resolve = (token) => {
      if (String(token).startsWith("@")) {
        return new Set([...(CLASS[token] || [])].filter((x) => present.has(x)));
      }
      return present.has(token) ? new Set([token]) : new Set();
    };

    const pairHits = new Map();
    const addPair = (rule, x, y, severity) => {
      if (x === y) return;
      const key = [x, y].sort().join("\u0000");
      const sev = severity || rule.severity;
      const existing = pairHits.get(key);
      if (existing && (SEVERITY_RANK[existing.severity] || 0) >= (SEVERITY_RANK[sev] || 0)) {
        return;
      }
      pairHits.set(key, {
        ...hitFromRule(rule, x, y, sev, "pair", medsByIngredient),
        _x: x,
        _y: y,
      });
    };

    for (const rule of INTERACTION_RULES) {
      const a = resolve(rule.a);
      const b = resolve(rule.b);
      if (!a.size || !b.size) continue;
      if (rule.a === rule.b && String(rule.a).startsWith("@")) {
        const members = [...a].sort();
        for (let i = 0; i < members.length; i += 1) {
          for (let j = i + 1; j < members.length; j += 1) {
            addPair(rule, members[i], members[j]);
          }
        }
        continue;
      }
      for (const x of [...a].sort()) {
        for (const y of [...b].sort()) {
          if (x !== y) addPair(rule, x, y);
        }
      }
    }

    if (DDI) {
      const list = [...present].sort();
      for (let i = 0; i < list.length; i += 1) {
        for (let j = i + 1; j < list.length; j += 1) {
          const key = [list[i], list[j]].sort().join("\u0000");
          const sev = DDI_MAP.get(key);
          if (!sev || pairHits.has(key)) continue;
          pairHits.set(key, { ...ddiHit(list[i], list[j], sev, medsByIngredient), _x: list[i], _y: list[j] });
        }
      }
    }
    report.uncovered = [...present].filter((x) => !isCovered(x)).sort();
    report.hits.push(...pairHits.values());

    const nsaids = new Set([...(CLASS["@NSAID"] || [])].filter((x) => present.has(x)));
    const blockers = new Set(
      [...(CLASS["@ACEI"] || []), ...(CLASS["@ARB"] || [])].filter((x) => present.has(x))
    );
    const diuretics = new Set(
      [...(CLASS["@DIURETIC"] || [])].filter((x) => present.has(x))
    );
    if (nsaids.size && blockers.size && diuretics.size) {
      const triple = [ [...nsaids].sort()[0], [...blockers].sort()[0], [...diuretics].sort()[0] ]
        .sort();
      report.hits.push({
        severity: "major",
        titleAr: "تأثير ثلاثي ضار على الكلى",
        mechanismAr: "يجمع مضاد التهاب مع خافض ضغط يحجب الأنجيوتنسين ومع مدر للبول.",
        effectAr: "قد يحدث فشل كلوي حاد وهبوط في الضغط.",
        managementAr: "تجنّب هذا الثلاثي، خصوصًا عند كبار السن أو مرضى الكلى.",
        ingredients: triple,
        products: productsFor(medsByIngredient, triple),
        kind: "triple",
      });
    }

    for (const [ingredient, meds] of medsByIngredient.entries()) {
      if (meds.length < 2) continue;
      report.hits.push({
        severity: "duplicate",
        titleAr: "تكرار نفس المادة الفعالة",
        mechanismAr: "تمت إضافة أكثر من منتج يحتوي على المادة نفسها.",
        effectAr: "يزداد خطر الجرعة الزائدة والأعراض الجانبية.",
        managementAr: "استخدم منتجًا واحدًا فقط واحسب مجموع الجرعات.",
        ingredients: [ingredient],
        products: productsFor(medsByIngredient, [ingredient]),
        kind: "duplicate",
      });
    }

    for (const className of DATA.duplicateClasses) {
      const members = [...(CLASS[className] || [])].filter((x) => present.has(x)).sort();
      if (members.length < 2) continue;
      const productCodes = new Set();
      for (const member of members) {
        for (const medicine of medsByIngredient.get(member) || []) {
          productCodes.add(medicine.code);
        }
      }
      if (productCodes.size < 2) continue;
      const hasPair = [...pairHits.values()].some(
        (hit) => members.includes(hit._x) && members.includes(hit._y)
      );
      if (hasPair) continue;
      report.hits.push({
        severity: "duplicate",
        titleAr: "تكرار علاجي داخل نفس المجموعة",
        mechanismAr: "تم اختيار أكثر من دواء من المجموعة العلاجية نفسها.",
        effectAr: "لا تُضاف فائدة علاجية غالبًا، وتزداد الأعراض الجانبية.",
        managementAr: "راجع الحاجة إلى كل دواء وأبقِ واحدًا فقط.",
        ingredients: members,
        products: productsFor(medsByIngredient, members),
        kind: "duplicate",
      });
    }

    report.hits.sort((a, b) => {
      const rank = (SEVERITY_RANK[b.severity] || 0) - (SEVERITY_RANK[a.severity] || 0);
      return rank || a.titleAr.localeCompare(b.titleAr, "ar");
    });

    const clinical = report.hits.filter((hit) => hit.severity !== "duplicate");
    report.clinicalCount = clinical.length;
    if (clinical.length) {
      report.maxSeverity = clinical.reduce(
        (best, hit) =>
          (SEVERITY_RANK[hit.severity] || 0) > (SEVERITY_RANK[best] || 0)
            ? hit.severity
            : best,
        clinical[0].severity
      );
    }
    for (const hit of report.hits) {
      report.counts[hit.severity] = (report.counts[hit.severity] || 0) + 1;
    }
    return report;
  }

  function interactionsFor(medicines) {
    const focus = new Set();
    for (const medicine of medicines || []) {
      for (const ingredient of medicine.ingredients || []) {
        if (ingredient && ingredient !== "UNKNOWN") focus.add(ingredient);
      }
    }
    if (!focus.size) return [];

    const resolveFull = (token) => {
      if (String(token).startsWith("@")) return new Set(CLASS[token] || []);
      return new Set([token]);
    };

    const hits = new Map();
    const add = (rule, x, y) => {
      if (x === y) return;
      const key = [x, y].sort().join("\u0000");
      const existing = hits.get(key);
      if (existing && (SEVERITY_RANK[existing.severity] || 0) >= (SEVERITY_RANK[rule.severity] || 0)) {
        return;
      }
      hits.set(key, hitFromRule(rule, x, y, rule.severity, "reference", null));
    };

    for (const rule of INTERACTION_RULES) {
      const a = resolveFull(rule.a);
      const b = resolveFull(rule.b);
      const focusA = [...a].filter((x) => focus.has(x));
      const focusB = [...b].filter((x) => focus.has(x));
      if (!focusA.length && !focusB.length) continue;

      if (rule.a === rule.b && String(rule.a).startsWith("@")) {
        for (const f of focusA) {
          for (const other of a) {
            if (other !== f) add(rule, f, other);
          }
        }
        continue;
      }
      for (const f of focusA) {
        for (const other of b) {
          if (other !== f) add(rule, f, other);
        }
      }
      for (const f of focusB) {
        for (const other of a) {
          if (other !== f) add(rule, f, other);
        }
      }
    }

    for (const f of focus) {
      for (const [other, sev] of DDI_PARTNERS.get(f) || []) {
        const key = [f, other].sort().join("\u0000");
        if (other === f || hits.has(key)) continue;
        hits.set(key, ddiHit(f, other, sev, null));
      }
    }

    return [...hits.values()].sort((a, b) => {
      const rank = (SEVERITY_RANK[b.severity] || 0) - (SEVERITY_RANK[a.severity] || 0);
      return rank || a.titleAr.localeCompare(b.titleAr, "ar");
    });
  }

  function dangerousInteractionsFor(medicines) {
    return interactionsFor(medicines).filter((hit) =>
      ["contraindicated", "major"].includes(hit.severity)
    );
  }

  // ----------------------------------------------------------------- search
  function searchMedicines(query, category, formGroup, limit) {
    const q = normalizeSearch(query);
    const max = limit || 250;
    const pool = DATA.medicines.filter((medicine) => {
      if (category && category !== "all" && medicine.a_level !== category) return false;
      if (formGroup && formGroup !== "all") {
        if (formGroup === "liquid" && medicine.form !== "LIQUID") return false;
        if (formGroup === "solid" && medicine.form !== "SOLID") return false;
        if (formGroup === "other" && ["LIQUID", "SOLID"].includes(medicine.form)) return false;
      }
      return true;
    });

    if (!q) {
      pool.sort((a, b) =>
        `${a.brand} ${a.description}`.localeCompare(`${b.brand} ${b.description}`, "en")
      );
      return { results: pool.slice(0, max), total: pool.length };
    }

    const tokens = q.split(" ");
    const latinTokens = tokens.filter((token) => /[a-z]/.test(token));
    const scored = [];
    for (const medicine of pool) {
      const blob = medicine.search_blob || "";
      if (!tokens.every((token) => blob.includes(token))) continue;
      if (
        latinTokens.some(
          (token) =>
            !new RegExp(`(?<![a-z0-9])${token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(blob)
        )
      ) {
        continue;
      }
      const desc = String(medicine.description || "").toLowerCase();
      const brand = String(medicine.brand || "").toLowerCase();
      const ingredient = String(medicine.ingredient_display || "").toLowerCase();
      let score = 0;
      if (brand === q) score += 160;
      else if (brand.startsWith(q)) score += 120;
      else if (brand.includes(q)) score += 85;
      if (desc.startsWith(q)) score += 130;
      else if (desc.includes(q)) score += 55;
      if (ingredient === q) score += 170;
      else if (ingredient.startsWith(q)) score += 100;
      else if (ingredient.includes(q)) score += 75;
      if ((medicine.arabic_blob || "").includes(q)) {
        score += medicine.arabic_blob === q ? 150 : 120;
        if ((medicine.ingredients || []).length === 1) score += 35;
      }
      for (const token of tokens) {
        if (brand.includes(token)) score += 30;
        if (ingredient.includes(token)) score += 28;
        if (desc.includes(token)) score += 8;
      }
      score -= desc.length * 0.15;
      scored.push({ score, medicine });
    }
    scored.sort(
      (a, b) =>
        b.score - a.score ||
        a.medicine.brand.localeCompare(b.medicine.brand, "en") ||
        a.medicine.description.localeCompare(b.medicine.description, "en")
    );
    return {
      results: scored.slice(0, max).map((row) => row.medicine),
      total: scored.length,
    };
  }

  root.DosageCore = {
    DATA,
    SEV_ORDER,
    SEVERITY_LABELS,
    SEVERITY_RANK,
    cleanText,
    normalizeSearch,
    parseStrength,
    strengthInUnit,
    parseConcentration,
    pretty,
    arName,
    prettyCombo,
    estimateWeight,
    arAge,
    usedWeight,
    resolveDoseKey,
    getRule,
    calculate,
    check,
    interactionsFor,
    dangerousInteractionsFor,
    isCovered,
    DDI_META: DDI ? { source: DDI.source, pairs: DDI.pairs.length, ingredients: DDI.names.length } : null,
    searchMedicines,
    medicineStrengthIn,
  };
})(globalThis);
