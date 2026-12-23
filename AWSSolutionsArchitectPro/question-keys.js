// question-keys.js — one stable key per question for history, bookmarks and
// recent mistakes. Load after quiz-data.js.
//
// Imported questions carry an `id` (e.g. "SAA-D1-001") and use it as their key.
// Questions without an id keep the old key: the first 80 characters of the text.
// Some imported questions start with the same 80 characters, so the old key
// mixed their progress together; the id keeps them apart.
//
// On first load, progress stored under an old text key is moved to the id key,
// but only when exactly one question owns that text key. Progress for keys
// shared by several questions can't be split, so it is left where it was.
// NOTE: identical copies live in AWSSolutionsArchitect and AWSSolutionsArchitectPro.
// Keep them in sync.
function qKeyOf(q) {
  return (q && q.id) || (q && q.q ? q.q.substring(0, 80) : '');
}

(function migrateQuestionKeys() {
  var prefix = 'sap'; // 'saa' in the Associate copy
  var FLAG = prefix + 'QuestionKeysV2';
  if (typeof quizQuestions === 'undefined' || localStorage.getItem(FLAG)) return;

  var owners = {};
  quizQuestions.forEach(function (q) {
    var old = q.q ? q.q.substring(0, 80) : '';
    (owners[old] = owners[old] || []).push(q);
  });
  var rename = {};
  Object.keys(owners).forEach(function (old) {
    var list = owners[old];
    if (list.length === 1 && list[0].id) rename[old] = list[0].id;
  });

  function read(k, fallback) {
    try { return JSON.parse(localStorage.getItem(k) || fallback); } catch (e) { return JSON.parse(fallback); }
  }
  function mergeEntry(map, oldKey, newKey) {
    var a = map[oldKey], b = map[newKey];
    if (!b) map[newKey] = a;
    else { b.correct = (b.correct || 0) + (a.correct || 0); b.wrong = (b.wrong || 0) + (a.wrong || 0); }
    delete map[oldKey];
  }
  function migrateMap(map) {
    Object.keys(map).forEach(function (k) { if (rename[k]) mergeEntry(map, k, rename[k]); });
    return map;
  }
  function migrateList(list) {
    var out = [];
    list.forEach(function (k) { var n = rename[k] || k; if (out.indexOf(n) < 0) out.push(n); });
    return out;
  }

  var hKey = prefix + 'QuizHistory', bKey = prefix + 'QuizBookmarks',
      rKey = prefix + 'RecentMistakes', sKey = prefix + 'QuizSessions';
  localStorage.setItem(hKey, JSON.stringify(migrateMap(read(hKey, '{}'))));
  localStorage.setItem(bKey, JSON.stringify(migrateList(read(bKey, '[]'))));
  localStorage.setItem(rKey, JSON.stringify(migrateList(read(rKey, '[]'))));
  var sessions = read(sKey, '[]');
  sessions.forEach(function (s) { if (s && s.history) migrateMap(s.history); });
  localStorage.setItem(sKey, JSON.stringify(sessions));
  localStorage.setItem(FLAG, '1');
})();
