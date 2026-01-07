// src/main.js

// КОНФІГУРАЦІЯ
const API_URL = 'https://jsonplaceholder.typicode.com/posts'; // ЗАВДАННЯ 7
const POSTS_PER_PAGE = 6; // ЗАВДАННЯ 9

// СТАН ДОДАТКУ
let state = {
  posts: [],
  filteredPosts: [],
  currentPage: 1,
  loading: false
};

// DOM ЕЛЕМЕНТИ
const postsContainer = document.getElementById("posts-container");
const searchInput = document.getElementById("search-input");
const totalPostsElem = document.getElementById("total-posts");
const totalViewsElem = document.getElementById("total-views");
const errorAlert = document.getElementById("error-alert");

// Пагінація
const prevBtn = document.getElementById("prev-page");
const nextBtn = document.getElementById("next-page");
const pageInfo = document.getElementById("page-info");

// Модальні вікна (Bootstrap 5 JS)
const postModal = new bootstrap.Modal(document.getElementById('postModal'));
const authModal = new bootstrap.Modal(document.getElementById('authModal'));

// --- 1. ЗАВАНТАЖЕННЯ ДАНИХ (INIT) ---
async function initApp() {
  setLoading(true);
  try {
    // ЗАВДАННЯ 10: Перевірка LocalStorage
    const localData = localStorage.getItem('blog_posts');
    
    if (localData) {
      console.log('Завантажено з LocalStorage');
      state.posts = JSON.parse(localData);
    } else {
      // ЗАВДАННЯ 7: Запит до API через Axios
      console.log('Запит до API...');
      const response = await axios.get(API_URL);
      
      // Додаємо фейкові дані (views, date), яких немає в API
      state.posts = response.data.map(post => ({
        ...post,
        views: Math.floor(Math.random() * 500) + 50,
        date: new Date().toISOString().split('T')[0]
      }));
      
      saveToLocal();
    }
    
    state.filteredPosts = [...state.posts];
    render();
  } catch (err) {
    // ЗАВДАННЯ 8: Обробка помилок
    showError("Помилка завантаження даних! Перевірте інтернет.");
    console.error(err);
  } finally {
    setLoading(false);
  }
}

// Збереження в LocalStorage
function saveToLocal() {
  localStorage.setItem('blog_posts', JSON.stringify(state.posts));
  updateStats();
}

// --- 2. ВІДОБРАЖЕННЯ (RENDER) ---
function render() {
  postsContainer.innerHTML = "";
  
  // ЗАВДАННЯ 9: Логіка Пагінації (slice)
  const start = (state.currentPage - 1) * POSTS_PER_PAGE;
  const end = start + POSTS_PER_PAGE;
  const paginatedPosts = state.filteredPosts.slice(start, end);

  if (paginatedPosts.length === 0) {
    postsContainer.innerHTML = '<div class="col-12 text-center">Нічого не знайдено</div>';
    return;
  }

  // Генерація HTML
  const html = paginatedPosts.map(post => `
    <div class="col-md-6 col-lg-4">
      <article class="post-card card h-100">
        <div class="card-body">
          <div class="meta-info d-flex justify-content-between">
            <span>${post.date}</span>
            <span>👁️ ${post.views}</span>
          </div>
          <h5 class="card-title">${post.title.length > 30 ? post.title.substring(0, 30) + '...' : post.title}</h5>
          <p class="card-text">${post.body ? post.body.substring(0, 100) : post.content}...</p>
          
          <div class="d-flex justify-content-end gap-2 mt-3">
            <button class="btn btn-warning btn-sm btn-edit" data-id="${post.id}">Ред.</button>
            <button class="btn btn-danger btn-sm btn-delete" data-id="${post.id}">Вид.</button>
          </div>
        </div>
      </article>
    </div>
  `).join("");

  postsContainer.innerHTML = html;
  updatePaginationControls();
  updateStats();
}

function updatePaginationControls() {
  const totalPages = Math.ceil(state.filteredPosts.length / POSTS_PER_PAGE);
  pageInfo.textContent = `Сторінка ${state.currentPage} з ${totalPages || 1}`;
  
  prevBtn.disabled = state.currentPage === 1;
  nextBtn.disabled = state.currentPage >= totalPages;
}

function updateStats() {
  totalPostsElem.textContent = state.posts.length;
  totalViewsElem.textContent = state.posts.reduce((acc, p) => acc + (p.views || 0), 0);
}

// --- 3. ОБРОБКА ПОДІЙ ---

// Пошук
searchInput.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();
  state.filteredPosts = state.posts.filter(p => 
    (p.title && p.title.toLowerCase().includes(term)) || 
    (p.body && p.body.toLowerCase().includes(term)) ||
    (p.content && p.content.toLowerCase().includes(term))
  );
  state.currentPage = 1;
  render();
});

// Пагінація
prevBtn.addEventListener("click", () => { if(state.currentPage > 1) { state.currentPage--; render(); }});
nextBtn.addEventListener("click", () => { state.currentPage++; render(); });

// Кнопки в шапці
document.getElementById("create-post-btn").addEventListener("click", () => {
  document.getElementById("post-form").reset();
  document.getElementById("post-form").dataset.mode = "create";
  document.getElementById("modalPostTitle").textContent = "Новий допис";
  postModal.show();
});
document.getElementById("register-btn").addEventListener("click", () => authModal.show());

// Делегування: Видалення та Редагування
postsContainer.addEventListener("click", (e) => {
  const target = e.target;
  const id = Number(target.dataset.id);

  if (target.classList.contains("btn-delete")) {
    if (confirm("Видалити цей допис?")) {
      state.posts = state.posts.filter(p => p.id !== id);
      state.filteredPosts = state.filteredPosts.filter(p => p.id !== id);
      saveToLocal();
      render();
    }
  }

  if (target.classList.contains("btn-edit")) {
    const post = state.posts.find(p => p.id === id);
    if (post) {
      document.getElementById("post-title").value = post.title;
      document.getElementById("post-content").value = post.body || post.content;
      
      const form = document.getElementById("post-form");
      form.dataset.mode = "edit";
      form.dataset.id = id;
      document.getElementById("modalPostTitle").textContent = "Редагування";
      postModal.show();
    }
  }
});

// Форма Поста (Створення/Редагування)
document.getElementById("post-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("post-title").value;
  const content = document.getElementById("post-content").value;
  const form = e.target;
  
  if (form.dataset.mode === "create") {
    const newPost = {
      id: Date.now(),
      title,
      body: content,
      content: content,
      views: 0,
      date: new Date().toISOString().split('T')[0]
    };
    state.posts.unshift(newPost);
  } else {
    const id = Number(form.dataset.id);
    const post = state.posts.find(p => p.id === id);
    if (post) {
      post.title = title;
      post.body = content;
      post.content = content;
    }
  }
  
  state.filteredPosts = [...state.posts];
  saveToLocal();
  render();
  postModal.hide();
});

// Форма Реєстрації (Валідація)
document.getElementById("register-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("reg-email");
  const pass = document.getElementById("reg-password");
  const confirm = document.getElementById("reg-confirm");
  let isValid = true;

  [email, pass, confirm].forEach(el => el.classList.remove("is-invalid"));

  if (!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    email.classList.add("is-invalid"); isValid = false;
  }
  if (pass.value.length < 6) {
    pass.classList.add("is-invalid"); isValid = false;
  }
  if (pass.value !== confirm.value || confirm.value === "") {
    confirm.classList.add("is-invalid"); isValid = false;
  }

  if (isValid) {
    alert("Успішно!");
    authModal.hide();
    e.target.reset();
  }
});

function setLoading(bool) { state.loading = bool; }
function showError(msg) {
  errorAlert.textContent = msg;
  errorAlert.classList.remove("d-none");
  setTimeout(() => errorAlert.classList.add("d-none"), 3000);
}

// ЗАПУСК
initApp();