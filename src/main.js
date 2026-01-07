// src/main.js

// 1. Початкові дані
let posts = [
  {
    id: 1,
    title: "Ласкаво просимо на Green Blog",
    content: "Спробуйте скористатися пошуком зверху або видалити цей пост. Це працює завдяки подіям input та click.",
    date: "2026-01-07"
  },
  {
    id: 2,
    title: "Делегування подій",
    content: "Ми не вішаємо обробник на кожну кнопку 'Видалити'. Ми вішаємо один обробник на батьківський контейнер.",
    date: "2026-01-08"
  },
  {
    id: 3,
    title: "Магія JavaScript",
    content: "Введіть слово 'Магія' у поле пошуку, і ви побачите тільки цей пост. Це подія input у дії.",
    date: "2026-01-09"
  }
];

// 2. Отримуємо елементи DOM
const postsContainer = document.getElementById("posts-container");
const searchInput = document.getElementById("search-input");
const createBtn = document.getElementById("create-post-btn");

// 3. Функція відображення (Render)
// Приймає аргумент postsToRender, щоб ми могли малювати відфільтрований список
function renderPosts(postsToRender) {
  postsContainer.innerHTML = ""; // Очищення

  if (postsToRender.length === 0) {
    postsContainer.innerHTML = '<p style="text-align:center; font-size: 1.2rem;">Нічого не знайдено.</p>';
    return;
  }

  postsToRender.forEach((post) => {
    const article = document.createElement("article");
    article.className = "post-card";
    
    // Додаємо data-id до кнопок, щоб знати, який пост видаляти/редагувати
    article.innerHTML = `
      <div class="post-header">
        <h3>${post.title}</h3>
        <span class="post-date">${post.date}</span>
      </div>
      <div class="post-content">
        <p>${post.content}</p>
      </div>
      <div class="post-actions">
        <button class="btn-action btn-edit" data-id="${post.id}">Редагувати</button>
        <button class="btn-action btn-delete" data-id="${post.id}">Видалити</button>
      </div>
    `;
    postsContainer.appendChild(article);
  });
}

// ==========================================
// ВИКОНАННЯ ЗАВДАННЯ 3: ОБРОБКА ПОДІЙ
// ==========================================

// А) Подія INPUT: "Живий" пошук
searchInput.addEventListener("input", (event) => {
  const searchTerm = event.target.value.toLowerCase();
  
  // Фільтруємо масив постів
  const filteredPosts = posts.filter((post) => 
    post.title.toLowerCase().includes(searchTerm) || 
    post.content.toLowerCase().includes(searchTerm)
  );

  // Малюємо тільки знайдені пости
  renderPosts(filteredPosts);
});

// Б) Подія CLICK з ДЕЛЕГУВАННЯМ (Delegation)
// Ми слухаємо кліки на контейнері, а не на кожній кнопці окремо
postsContainer.addEventListener("click", (event) => {
  const target = event.target; // Елемент, на який клікнули

  // Перевірка: чи клікнули ми на кнопку "Видалити"?
  if (target.classList.contains("btn-delete")) {
    const postId = Number(target.dataset.id);
    
    const confirmDelete = confirm("Ви дійсно хочете видалити цей допис?");
    
    if (confirmDelete) {
      // Видаляємо пост з масиву
      posts = posts.filter(post => post.id !== postId);
      // Оновлюємо інтерфейс (малюємо актуальний список)
      // (Тут передаємо searchInput.value, щоб зберегти фільтрацію, якщо вона є)
      const searchTerm = searchInput.value.toLowerCase();
      const currentPosts = posts.filter(p => p.title.toLowerCase().includes(searchTerm));
      renderPosts(currentPosts);
    }
  }

  // Перевірка: чи клікнули ми на кнопку "Редагувати"?
  if (target.classList.contains("btn-edit")) {
    alert("Функціонал редагування буде реалізовано в наступних завданнях.");
  }
});

// В) Подія CLICK: Кнопка в шапці
createBtn.addEventListener("click", () => {
  alert("Відкриття форми створення поста... (Завдання 5)");
});

// Перший запуск: малюємо всі пости
renderPosts(posts);