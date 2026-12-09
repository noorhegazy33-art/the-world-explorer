// الملف الأساسي: بيعمل الكائن الفاضي ودالة addLM اللي بتضيف معالم لأي دولة.
// المفتاح في كل ملف هو كود الدولة (ADM0_A3).
// كل معلم ممكن يكون له type: 'history' (تاريخي) أو 'modern' (حديث) أو 'nature' (طبيعة).
// لو ما كتبتش type بيتحسب تاريخي.
const LANDMARKS = {};

function addLM(obj) {
  Object.keys(obj).forEach(code => {
    if (!LANDMARKS[code]) LANDMARKS[code] = [];
    LANDMARKS[code].push(...obj[code]);
  });
}