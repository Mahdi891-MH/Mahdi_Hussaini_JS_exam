'use strict';

/*
  JAVASCRIPT PRACTICAL EXAM STARTER FILE
  Rename this file to app.js before starting.
  Complete every TODO using plain JavaScript.
*/

const starterTasks = [
  { id: 1, title: 'Review DOM event listeners', priority: 'high', category: 'Study', completed: false },
  { id: 2, title: 'Prepare product filtering exercise', priority: 'medium', category: 'Project', completed: true },
  { id: 3, title: 'Read about localStorage', priority: 'low', category: 'Study', completed: false },
  { id: 4, title: 'Meet project team at 2:00 PM', priority: 'medium', category: 'Meeting', completed: false }
];

const starterProducts = [
  { id: 1, name: 'JavaScript Essentials', category: 'Development', price: 24, icon: 'JS', a: '#1d4ed8', b: '#0f766e', description: 'A practical guide to variables, functions, arrays, events, and DOM manipulation.' },
  { id: 2, name: 'UI Component Kit', category: 'Design', price: 18, icon: 'UI', a: '#7c3aed', b: '#db2777', description: 'Reusable interface cards, buttons, forms, alerts, and dashboard components.' },
  { id: 3, name: 'Focus Planner Pro', category: 'Productivity', price: 12, icon: '✓', a: '#ea580c', b: '#f59e0b', description: 'A planning toolkit for weekly goals, time blocks, and assignment deadlines.' },
  { id: 4, name: 'Advanced DOM Projects', category: 'Development', price: 32, icon: '</>', a: '#0f766e', b: '#16a34a', description: 'Build modals, tabs, filters, carts, validation, and interactive dashboards.' },
  { id: 5, name: 'Design System Starter', category: 'Design', price: 28, icon: 'DS', a: '#be123c', b: '#7c3aed', description: 'Typography, spacing, color tokens, responsive layouts, and component rules.' },
  { id: 6, name: 'Study Sprint Board', category: 'Productivity', price: 15, icon: '⚡', a: '#0369a1', b: '#1d4ed8', description: 'Organize study sprints and track progress through simple visual boards.' }
];

// TODO 1: Create reusable selector/helper functions.
function select(selector, parent = document) {
  return parent.querySelector(selector);
}

function selectAll(selector, parent = document) {
  return Array.from(parent.querySelectorAll(selector));
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`Could not load "${key}" from localStorage.`, error);
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Could not save "${key}" to localStorage.`, error);
  }
}

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// TODO 2: Implement showToast(message).
let toastTimer = null;

function showToast(message) {
  const toast = select('#toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}


// TODO 3: Implement the light/dark theme toggle with localStorage.
const THEME_KEY = 'codelab-theme';

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  saveJSON(THEME_KEY, theme);
}

function initialiseTheme() {
  const savedTheme = loadJSON(THEME_KEY, 'light');
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  selectAll('.theme-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(nextTheme);
      showToast(nextTheme === 'dark' ? 'Dark theme enabled.' : 'Light theme enabled.');
    });
  });
}

/* PAGE 1 — Interactive Task Manager */

const TASKS_KEY = 'codelab-tasks';
let tasks = [];

function initialiseTasks() {
  // TODO: Load tasks from localStorage or starterTasks.
  // TODO: Render task items with template literals.
  // TODO: Add, toggle, delete, search, filter, and clear completed tasks.
  // TODO: Update all four statistics after every change.

  const saved = loadJSON(TASKS_KEY, null);
  tasks = Array.isArray(saved) && saved.length ? saved : starterTasks.map((task) => ({ ...task }));

  updateTodayLabels();
  renderTasks();
  updateTaskStats();
  bindTaskEvents();

}

/** Set the hero date badge to today's weekday and formatted date */
function updateTodayLabels() {
  const todayLabel = select('#todayLabel');
  const dateLabel = select('#dateLabel');
  if (!todayLabel || !dateLabel) return;

  const now = new Date();
  const weekday = now.toLocaleDateString('en-GB', { weekday: 'long' });
  const dateText = now.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  todayLabel.textContent = weekday;
  dateLabel.textContent = dateText;
}

function persistTasks() {
  saveJSON(TASKS_KEY, tasks);
}

/** Apply search + status filters, then return the visible subset */
function getVisibleTasks() {
  const search = (select('#taskSearch')?.value || '').trim().toLowerCase();
  const status = select('#statusFilter')?.value || 'all';

  return tasks.filter((task) => {
    const matchesSearch =
      !search ||
      task.title.toLowerCase().includes(search) ||
      task.category.toLowerCase().includes(search);

    const matchesStatus =
      status === 'all' ||
      (status === 'completed' && task.completed) ||
      (status === 'pending' && !task.completed);

    return matchesSearch && matchesStatus;
  });
}

/** Render the task list with template literals */
function renderTasks() {
  const list = select('#taskList');
  if (!list) return;

  const visible = getVisibleTasks();

  if (!visible.length) {
    list.innerHTML = `
      <li class="empty-state">
        No tasks match your search or filter.
      </li>
    `;
    return;
  }

  list.innerHTML = visible
    .map((task) => {
      const doneClass = task.completed ? 'done' : '';
      const checkMark = task.completed ? '✓' : '';

      return `
        <li class="task-item ${doneClass}" data-id="${task.id}">
          <button class="check-btn" type="button" data-action="toggle" aria-label="Toggle task">
            ${checkMark}
          </button>
          <div>
            <div class="task-title">${escapeHTML(task.title)}</div>
            <div class="task-meta">
              <span class="badge ${escapeHTML(task.priority)}">${escapeHTML(task.priority)} priority</span>
              <span class="badge">${escapeHTML(task.category)}</span>
            </div>
          </div>
          <div class="task-actions">
            <button class="icon-btn" type="button" data-action="delete" aria-label="Delete task">×</button>
          </div>
        </li>
      `;
    })
    .join('');
}

/** Recalculate total, completed, pending, and completion rate */
function updateTaskStats() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const totalCount = select('#totalCount');
  const completedCount = select('#completedCount');
  const pendingCount = select('#pendingCount');
  const completionRate = select('#completionRate');

  if (totalCount) totalCount.textContent = String(total);
  if (completedCount) completedCount.textContent = String(completed);
  if (pendingCount) pendingCount.textContent = String(pending);
  if (completionRate) completionRate.textContent = `${rate}%`;
}

function refreshTasks() {
  renderTasks();
  updateTaskStats();
  persistTasks();
}

function bindTaskEvents() {
  const form = select('#taskForm');
  const search = select('#taskSearch');
  const filter = select('#statusFilter');
  const clearBtn = select('#clearCompleted');
  const list = select('#taskList');

  // 2. Add a new task without refreshing the page
  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    const titleInput = select('#taskTitle');
    const priorityInput = select('#taskPriority');
    const categoryInput = select('#taskCategory');

    const title = titleInput.value.trim();
    if (!title) {
      showToast('Please enter a task title.');
      return;
    }

    const nextId = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;

    tasks.unshift({
      id: nextId,
      title,
      priority: priorityInput.value,
      category: categoryInput.value,
      completed: false
    });

    form.reset();
    priorityInput.value = 'medium';
    refreshTasks();
    showToast('Task added successfully.');
  });

  // 5. Search by title or category
  search?.addEventListener('input', () => renderTasks());

  // 6. Filter by all / pending / completed
  filter?.addEventListener('change', () => renderTasks());

  // 7. Clear all completed tasks
  clearBtn?.addEventListener('click', () => {
    const before = tasks.length;
    tasks = tasks.filter((task) => !task.completed);

    if (tasks.length === before) {
      showToast('No completed tasks to clear.');
      return;
    }

    refreshTasks();
    showToast('Completed tasks cleared.');
  });

  // 3 & 4. Toggle completed / pending, and delete (event delegation)
  list?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    const item = button.closest('.task-item');
    if (!item) return;

    const id = Number(item.dataset.id);
    const action = button.dataset.action;
    const task = tasks.find((entry) => entry.id === id);
    if (!task) return;

    if (action === 'toggle') {
      task.completed = !task.completed;
      refreshTasks();
      showToast(task.completed ? 'Task marked completed.' : 'Task marked pending.');
    }

    if (action === 'delete') {
      tasks = tasks.filter((entry) => entry.id !== id);
      refreshTasks();
      showToast('Task deleted.');
    }
  });
}


/* PAGE 2 — Dynamic Product Explorer */

const CART_KEY = 'codelab-cart';
let cart = [];

function initialiseProducts() {
  // TODO: Render starterProducts as cards.
  // TODO: Implement search, category filtering, and sorting.
  // TODO: Implement product details modal.
  // TODO: Implement cart drawer, quantities, removal, totals, and localStorage.

  // Restore cart from localStorage
  const savedCart = loadJSON(CART_KEY, []);
  cart = Array.isArray(savedCart) ? savedCart : [];
}

/** Search, filter, and sort products, then return the visible list */
function getVisibleProducts() {
  const search = (select('#productSearch')?.value || '').trim().toLowerCase();
  const category = select('#categoryFilter')?.value || 'all';
  const sort = select('#sortProducts')?.value || 'default';

  let results = starterProducts.filter((product) => {
    const matchesSearch =
      !search ||
      product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  // Sort by name or price (keep a copy so starterProducts stays unchanged)
  results = [...results];

  if (sort === 'price-low') {
    results.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    results.sort((a, b) => b.price - a.price);
  } else if (sort === 'name') {
    results.sort((a, b) => a.name.localeCompare(b.name));
  }

  return results;
}

/** 1. Render product cards from the data array */
function renderProducts() {
  const grid = select('#productGrid');
  const visibleCount = select('#visibleCount');
  if (!grid) return;

  const products = getVisibleProducts();

  // 5. Display the number of visible products
  if (visibleCount) {
    visibleCount.textContent = `${products.length} item${products.length === 1 ? '' : 's'}`;
  }

  if (!products.length) {
    grid.innerHTML = `<div class="empty-state">No products match your search or filter.</div>`;
    return;
  }

  grid.innerHTML = products
    .map(
      (product) => `
      <article class="panel product-card" data-id="${product.id}" style="--product-a:${product.a}; --product-b:${product.b};">
        <div class="product-art">
          <div class="product-icon">${escapeHTML(product.icon)}</div>
          <small>${escapeHTML(product.category)}</small>
        </div>
        <div class="product-content">
          <h3>${escapeHTML(product.name)}</h3>
          <p>${escapeHTML(product.description)}</p>
          <div class="product-bottom">
            <div class="price">
              <strong>$${product.price}</strong>
              <span> one-time</span>
            </div>
            <div class="product-buttons">
              <button class="btn btn-outline btn-small" type="button" data-action="view">View</button>
              <button class="btn btn-primary btn-small" type="button" data-action="add">Add</button>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}


function initialiseRegistration() {
  // TODO: Create validation rules for all fields.
  // TODO: Display errors and update valid-field count.
  // TODO: Implement show/hide password and strength indicator.
  // TODO: Update profile preview and biography counter in real time.
  // TODO: Display the success modal only after valid submission.
}

document.addEventListener('DOMContentLoaded', () => {
  // TODO: Call the correct initialisation functions.
});

// showToast("This is toast");

document.addEventListener('DOMContentLoaded', () => {
  initialiseTheme();

  const page = document.body.dataset.page;

  if (page === 'tasks') {
    initialiseTasks();
  } else if (page === 'products') {
    initialiseProducts();
  }

});