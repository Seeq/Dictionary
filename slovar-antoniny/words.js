// Словарь. Чтобы добавить слово: положите картинку в img/ и допишите строку.
// id    латиницей, попадает в ссылку    word  как говорит Антонина
// real  что это значит на самом деле    text  шуточное толкование
// img   квадратная картинка             color цвет сияния вокруг карточки
const WORDS = [
  { id: 'priyatnost', word: 'Приятность усталая', real: 'приятная усталость', text: 'Когда сил уже нет, но день был такой хороший, что и не жалко.', img: 'img/priyatnost.webp', color: '#ff5f6b' },
  { id: 'ptichka-blyuster', word: 'птичка блюстер', real: 'смысл неизвестен, какая-то птица', text: 'Науке известно немного: она синяя, грустная и, кажется, играет блюз.', img: 'img/ptichka-blyuster.webp', color: '#7cc8fa' },
  { id: 'phenyuk', word: 'пхенюк', real: 'блюдо корейской кухни', text: 'Опознаётся по пару, перцу и желанию немедленно запить.', img: 'img/phenyuk.webp', color: '#f5dba0' },
  { id: 'shlem', word: 'шлем', real: 'шмель', text: 'Полосатый, мохнатый, жужжит. Технику безопасности соблюдает.', img: 'img/shlem.webp', color: '#ffc928' },
  { id: 'disfleksiya', word: 'дисфлексия', real: 'дислексия', text: 'А ещё это полное отсутствие флекса. Мышцы есть, а похвастаться не выходит.', img: 'img/disfleksiya.webp', color: '#8ff0a0' },
  { id: 'dzha-kalib', word: 'Джа Калиб', real: 'Бурдж-Халифа', text: 'Самое высокое здание в мире, случайно названное именем рэпера.', img: 'img/dzha-kalib.webp', color: '#8fb8f5' },
  { id: 'retvillery', word: 'золотистые ретвиллеры и лабладоры', real: 'золотистые ретриверы и лабрадоры', text: 'Очень добрые собаки, выведенные в лаборатории речи.', img: 'img/retvillery.webp', color: '#f6b83c' },
  { id: 'petro-metrogradskaya', word: 'петро метроградская', real: 'метро «Петроградская»', text: 'Станция та же самая, просто слоги вышли не на своей остановке.', img: 'img/petro-metrogradskaya.webp', color: '#2fb5a8' },
  { id: 'chesat-gulyami', word: 'чесать гулями', real: 'гулять часами', text: 'Идти без цели и не смотреть на время. Голуби одобряют.', img: 'img/chesat-gulyami.webp', color: '#b79be8' },
  { id: 'letuchie-myshtsy', word: 'летучие мыщцы', real: 'смысл неизвестен', text: 'Висят вниз головой и качаются. Дальше учёные спорят.', img: 'img/letuchie-myshtsy.webp', color: '#ff6a6a' },
  { id: 'piter-parket', word: 'питер паркет', real: 'Питер Паркер', text: 'Дружелюбный сосед, только теперь ещё и дубовый.', img: 'img/piter-parket.webp', color: '#dd9a4c' },
  { id: 'bankong', word: 'Банконг', real: 'Бангкок', text: 'Столица Таиланда, где за порядком следит очень большая обезьяна.', img: 'img/bankong.webp', color: '#a765e0' },
];
