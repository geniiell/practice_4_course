// src/main.js

// 1. СТРУКТУРА ДАНИХ
// Додали поле 'views' для демонстрації роботи з числами
let posts = [
  {
    id: 1,
    title: "Ласкаво просимо на Green Blog",
    content: "Це наш перший допис. Ми додали поле views, щоб рахувати статистику.",
    date: "2026-01-07",
    views: 150
  },
  {
    id: 2,
    title: "Методи масивів JS",
    content: "Map, Filter, Reduce - це три кити функціонального програмування в JS.",
    date: "2026-01-08",
    views: 320
  },
  {
    id: 3,
    title: "Статистика блогу",
    content: "Подивіться на блок зверху. Цифри там рахуються автоматично через reduce.",
    date: "2026-01-09",
    views: 45
  }
];

// 2. DOM ЕЛЕМЕНТИ
const postsContainer = document.getElementById("posts-container");
const searchInput = document.getElementById("search-input");
const createBtn = document.getElementById("create-post-btn");
const totalPostsElem = document.getElementById("total-posts");
const totalViewsElem = document.getElementById("total-views");

// 3. ФУНКЦІЇ (ОПЕРАЦІЇ НАД ДАНИМИ)

// [READ] Відображення даних (Використання MAP)
function renderPosts(postsToRender) {
  // Оновлюємо статистику при кожному рендері
  updateStats(postsToRender);

  if (postsToRender.length === 0) {
    postsContainer.innerHTML = '<p style="text-align:center">Нічого не знайдено.</p>';
    return;
  }

  // --- МЕТОД MAP ---
  // Ми трансформуємо масив об'єктів у масив HTML-рядків
  const htmlString = postsToRender.map((post) => {
    return `
      <article class="post-card">
        <div class="post-header">
          <h3>${post.title}</h3>
          <div class="meta">
            <span class="post-date">${post.date}</span>
            <span class="post-views">👁️ ${post.views}</span>
          </div>
        </div>
        <div class="post-content">
          <p>${post.content}</p>
        </div>
        <div class="post-actions">
          <button class="btn-action btn-edit" data-id="${post.id}">Редагувати</button>
          <button class="btn-action btn-delete" data-id="${post.id}">Видалити</button>
        </div>
      </article>
    `;
  }).join(""); // Об'єднуємо масив рядків у один великий текст

  // Вставляємо згенерований HTML
  postsContainer.innerHTML = htmlString;
}

// [CREATE] Додавання нового елемента (Використання PUSH)
function addNewPost() {
  // Поки що використовуємо prompt, бо форми будуть в наступному завданні
  const title = prompt("Введіть заголовок поста:");
  if (!title) return;
  
  const content = prompt("Введіть текст поста:");
  if (!content) return;

  const newPost = {
    id: Date.now(), // Генеруємо унікальний ID
    title: title,
    content: content,
    date: new Date().toISOString().split('T')[0], // Поточна дата
    views: 0 // Початкові перегляди
  };

  // --- МЕТОД PUSH ---
  // Додаємо новий об'єкт в кінець масиву
  posts.push(newPost);
  
  // Перемальовуємо інтерфейс
  renderPosts(posts);
}

// [STATS] Підрахунок статистики (Використання REDUCE)
function updateStats(currentPosts) {
  totalPostsElem.textContent = currentPosts.length;

  // --- МЕТОД REDUCE ---
  // Проходимо по масиву і накопичуємо суму переглядів
  // acc (accumulator) - накопичена сума
  // post - поточний елемент
  // 0 - початкове значення
  const totalViews = currentPosts.reduce((acc, post) => {
    return acc + post.views;
  }, 0);

  totalViewsElem.textContent = totalViews;
}

// 4. ОБРОБКА ПОДІЙ

// [SEARCH] Пошук (Використання FILTER)
searchInput.addEventListener("input", (event) => {
  const searchTerm = event.target.value.toLowerCase();

  // --- МЕТОД FILTER ---
  // Створюємо новий масив, в якому залишаються тільки ті пости, що підходять
  const filteredPosts = posts.filter((post) => 
    post.title.toLowerCase().includes(searchTerm) || 
    post.content.toLowerCase().includes(searchTerm)
  );

  renderPosts(filteredPosts);
});

// Делегування подій (Видалення та Редагування)
postsContainer.addEventListener("click", (event) => {
  const target = event.target;
  const postId = Number(target.dataset.id);

  // [DELETE] Видалення (Використання FILTER)
  if (target.classList.contains("btn-delete")) {
    if (confirm("Видалити цей допис?")) {
      // Перезаписуємо масив, залишаючи всі пости, ОКРІМ того, що має цей ID
      posts = posts.filter(post => post.id !== postId);
      renderPosts(posts); // Оновлюємо, передаючи актуальний масив
    }
  }

  // [UPDATE] Редагування (Пошук індексу та зміна полів)
  if (target.classList.contains("btn-edit")) {
    // Знаходимо пост, який треба редагувати
    const postToEdit = posts.find(post => post.id === postId);
    
    if (postToEdit) {
      const newTitle = prompt("Змінити заголовок:", postToEdit.title);
      const newContent = prompt("Змінити текст:", postToEdit.content);
      
      if (newTitle && newContent) {
        // Оновлюємо поля об'єкта (JavaScript передає об'єкти за посиланням, тому масив теж оновиться)
        postToEdit.title = newTitle;
        postToEdit.content = newContent;
        renderPosts(posts);
      }
    }
  }
});

// Кнопка створення поста
createBtn.addEventListener("click", addNewPost);

// Перший запуск
renderPosts(posts);