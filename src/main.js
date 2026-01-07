// src/main.js

// 1. Масив даних (імітація бази даних блогу)
const posts = [
  {
    id: 1,
    title: "Ласкаво просимо на Green&Gold Blog",
    content: "Це приклад динамічного створення контенту. Цей текст не прописаний в HTML, він живе в JavaScript масиві.",
    date: "2026-01-07"
  },
  {
    id: 2,
    title: "Робота з DOM-деревом",
    content: "Ми використовуємо document.createElement() щоб створити картку, та appendChild() щоб додати її на сторінку.",
    date: "2026-01-08"
  },
  {
    id: 3,
    title: "Дизайн та Стилі",
    content: "Наші пости тепер широкі та мають смарагдово-золоту гаму, що відповідає новому стилю.",
    date: "2026-01-09"
  }
];

// 2. Селектор: знаходимо контейнер, куди будемо вставляти пости
const postsContainer = document.getElementById("posts-container");

// 3. Функція створення та оновлення DOM
function renderPosts() {
  // Очищення вмісту (зміна вмісту елементів)
  postsContainer.innerHTML = "";

  // Перевірка на порожній масив
  if (posts.length === 0) {
    postsContainer.innerHTML = '<p style="text-align:center">Постів немає.</p>';
    return;
  }

  // Створення вузлів (nodes)
  posts.forEach((post) => {
    // 1. Створюємо елемент (вузол) article
    const article = document.createElement("article");
    article.className = "post-card"; // Додаємо клас для стилів

    // 2. Наповнюємо його контентом (змінюємо вміст)
    article.innerHTML = `
      <div class="post-header">
        <h3>${post.title}</h3>
        <span class="post-date">${post.date}</span>
      </div>
      <div class="post-content">
        <p>${post.content}</p>
      </div>
      <div class="post-actions">
        <button class="btn-action btn-edit">Редагувати</button>
        <button class="btn-action btn-delete">Видалити</button>
      </div>
    `;

    // 3. Вставляємо вузол у DOM-дерево
    postsContainer.appendChild(article);
  });
}

// Запуск функції
renderPosts();