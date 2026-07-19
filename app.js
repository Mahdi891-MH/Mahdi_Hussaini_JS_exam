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


function initialiseTasks() {
  // TODO: Load tasks from localStorage or starterTasks.
  // TODO: Render task items with template literals.
  // TODO: Add, toggle, delete, search, filter, and clear completed tasks.
  // TODO: Update all four statistics after every change.
}

function initialiseProducts() {
  // TODO: Render starterProducts as cards.
  // TODO: Implement search, category filtering, and sorting.
  // TODO: Implement product details modal.
  // TODO: Implement cart drawer, quantities, removal, totals, and localStorage.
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

});