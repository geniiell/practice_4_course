// 1. Створюємо масив з даними (імітація бази даних)
let posts = [
  {
    id: 1,
    title: "Ласкаво просимо на мій блог!",
    content: "Це мій перший динамічний пост. Він створений за допомогою JavaScript, а не просто написаний в HTML. Тут я буду ділитися своїм прогресом у навчанні.",
    date: "2026-01-07"
  },
  {
    id: 2,
    title: "Вивчаємо DOM у JS",
    content: "Document Object Model (DOM) дозволяє нам змінювати сторінку 'на льоту'. Ми можемо додавати, видаляти та змінювати елементи без перезавантаження сторінки.",
    date: "2026-01-08"
  },
  {
    id: 3,
    title: "Плани на майбутнє",
    content: "Далі я планую додати можливість створення нових постів через форму та зберігати їх у LocalStorage, щоб вони не зникали.",
    date: "2026-01-09"
  }
];

// 2. Знаходимо елемент-контейнер в HTML, куди будемо вставляти пости
const postsContainer = document.getElementById("posts-container");

// 3. Функція для відображення (рендеру) постів на сторінці
function renderPosts() {
  // Очищаємо контейнер, щоб уникнути дублювання при оновленні
  postsContainer.innerHTML = "";

  // Якщо постів немає, показуємо повідомлення
  if (posts.length === 0) {
    postsContainer.innerHTML = "<p>Постів поки немає.</p>";
    return;
  }

  // Проходимося по кожному посту в масиві
  posts.forEach((post) => {
    // Створюємо новий елемент div для картки
    const article = document.createElement("article");
    article.className = "post-card"; // Додаємо клас для стилів

    // Наповнюємо картку HTML-розміткою, підставляючи дані з об'єкта post
    article.innerHTML = `
      <div class="post-header">
        <h3>${post.title}</h3>
        <span class="post-date">${post.date}</span>
      </div>
      <div class="post-content">
        <p>${post.content}</p>
      </div>
      <div class="post-actions">
        <button class="btn-action btn-edit" onclick="alert('Редагування поки не працює')">Редагувати</button>
        <button class="btn-action btn-delete" onclick="alert('Видалення поки не працює')">Видалити</button>
      </div>
    `;

    // Додаємо готову картку в контейнер на сторінці
    postsContainer.appendChild(article);
  });
}

// 4. Викликаємо функцію одразу після завантаження скрипта
renderPosts();