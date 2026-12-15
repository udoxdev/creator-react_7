// Рівні уроку: один список для сторінки учня, панелі адміна і сервера.
// type: "quiz" — бали ставляться автоматично за тест;
//       "photo" — учень надсилає скрін або фото, бали ставить адмін.
(function (root) {
  var LESSON = {
    course: 'Front-end · Модуль React',
    title: 'Форми і валідація',
    num: 7,
    kahoot: 'https://create.kahoot.it/details/83439a48-47c9-4c10-9159-93c32626b454'
  };
  var LEVELS = [
    { id: 'l1', icon: '🚀', title: 'Сервер і Swagger',          tag: 'Разом',       type: 'photo', points: 10 },
    { id: 'l2', icon: '🧠', title: 'Керована форма',            tag: 'Теорія',      type: 'quiz',  points: 10 },
    { id: 'l3', icon: '🛠️', title: 'Практика 1. Форма',         tag: 'Практика',    type: 'photo', points: 15 },
    { id: 'l4', icon: '🧪', title: 'Практика 2а. validate',     tag: 'Практика',    type: 'photo', points: 10 },
    { id: 'l5', icon: '🟥', title: 'Практика 2б. Помилки',      tag: 'Практика',    type: 'photo', points: 15 },
    { id: 'l6', icon: '📡', title: 'Відправка на сервер',       tag: 'Теорія',      type: 'quiz',  points: 10 },
    { id: 'l7', icon: '🎉', title: 'Практика 3. «Вітаємо»',     tag: 'Практика',    type: 'photo', points: 15 },
    { id: 'l8', icon: '👁️', title: 'Практика 4. Пароль',        tag: 'Практика',    type: 'photo', points: 5 },
    { id: 'l9', icon: '🏆', title: 'Фінальний тест',            tag: 'Фінал',       type: 'quiz',  points: 10 }
  ];
  // Бали за тест: без помилок — усі; кожна помилка −2; але не менше половини.
  function quizPoints(max, mistakes) {
    return Math.max(Math.ceil(max / 2), max - 2 * Math.max(0, mistakes | 0));
  }
  var api = { LESSON: LESSON, LEVELS: LEVELS, quizPoints: quizPoints,
    MAX: LEVELS.reduce(function (a, l) { return a + l.points; }, 0) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CREATOR = api;
})(this);
