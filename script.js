const dataAll = [
  { name: "Масон", ripening: "95-105 днів", color: "рожевий", taste: "легкий мускат", price: 200 },
  { name: "Софа", ripening: "100-110 днів", color: "рожево-червоні", taste: "легкий мускат", price: 150 },
  { name: "Журавчик Вишневий", ripening: "105-110 днів", color: "рожево-червоні", taste: "гармонійний", price: 200 },
  { name: "Емір", ripening: "110-120 днів", color: "Темно-фіолетовий", taste: "солодкий", price: 200 },
  { name: "Зоренька", ripening: "90-100 днів", color: "рожево-сиреневий", taste: "гармонійний", price: 200 },
  { name: "Урум", ripening: "100-115 днів", color: "темно-рожевий", taste: "гармонійний", price: 150 },
  { name: "Біла Леді", ripening: "105-115 днів", color: "білий", taste: "солодкий", price: 200 },
  { name: "Пам’яті Шмельова", ripening: "100-110 днів", color: "жовто-рожевий", taste: "гармонійний", price: 200 },
  { name: "Водолій", ripening: "100-110 днів", color: "янтарно-жовтий", taste: "мускат", price: 200 },
  { name: "Алінка", ripening: "100-110 днів", color: "жовтий", taste: "гармонійний", price: 200 },
  { name: "Динька", ripening: "90‑95 днів", color: "яскраво‑рожевий", taste: "гармонійний", price: 200 },
  { name: "Фламія", ripening: "100-115 днів", color: "рожево-червоний", taste: "мускат", price: 200 },
  { name: "Байконур", ripening: "95–110 днів", color: "темно-фіолетовий", taste: "гармонійний", price: 150 },
  { name: "Дар’я", ripening: "100–110 днів", color: "світло-жовтий", taste: "гармонійний", price: 150 },
  { name: "Шансон", ripening: "95–105 днів", color: "яскраво‑рожевий", taste: "гармонійний", price: 200 },
  { name: "Юпітер", ripening: "105–125 днів", color: "червоний", taste: "гармонійний", price: 150 },
  { name: "Зевс", ripening: "105-110 днів", color: "червоний", taste: "гармонійний", price: 200 },
  { name: "Клубничний", ripening: "105–110 днів", color: "темно-червоно-фіолетовий", taste: "гармонійний", price: 200 },
  { name: "Імператриця", ripening: "120–130 днів", color: "червоний з фіолетовим відтінком", taste: "гармонійний з мускатним відтінком", price: 200 },
  { name: "Фаберже", ripening: "115–125 днів", color: "жовто-рожевий", taste: "гармонійний", price: 200 },
  { name: "Гамлет", ripening: "105–110 днів", color: "рожевий", taste: "гармонійний", price: 200 },
  { name: "Оригинал", ripening: "135–145 днів", color: "рожевий", taste: "гармонійний", price: 150 },
  { name: "Білий Лебідь", ripening: "95–100 днів", color: "білий", taste: "гармонійний", price: 200 },
  { name: "Лівія", ripening: "105–110 днів", color: "рожевий", taste: "гармонійний", price: 150 },
  { name: "Чорна Скеля", ripening: "115–120 днів", color: "темно-синій", taste: "гармонійний", price: 200 },
  { name: "Рембо", ripening: "105–110 днів", color: "темно-фіолетовий", taste: "гармонійний", price: 200 },
  { name: "Торнадо", ripening: "120–130 днів", color: "темно-фіолетовий", taste: "гармонійний", price: 200 },
  { name: "Новичок", ripening: "95–100 днів", color: "чорний з пруїном", taste: "гармонійний", price: 200 },
  { name: "Посланник", ripening: "120–130 днів", color: "синьо-фіолетовий", taste: "гармонійний", price: 200 },
  { name: "Велюр", ripening: "95–100 днів", color: "темно-червоний", taste: "гармонійний", price: 200 },
  { name: "Богема", ripening: "110–115 днів", color: "рожевий", taste: "мускатний", price: 150 },
  { name: "Юліан", ripening: "95–105 днів", color: "рожевий", taste: "гармонійний", price: 150 },
  { name: "Олімп", ripening: "115–120 днів", color: "темно-червоний", taste: "гармонійний", price: 200 },
  { name: "Преображення", ripening: "110–115 днів", color: "рожево-жовтий", taste: "гармонійний", price: 150 },
  { name: "Каталонія", ripening: "95–100 днів", color: "темно-фіолетовий", taste: "гармонійний", price: 200 },
  { name: "Голд Фінгер", ripening: "115–120 днів", color: "жовто-зелений", taste: "гармонійний", price: 200 },
  { name: "Подарунок Білорусі", ripening: "100-105 днів", color: "темно-фіолетовий", taste: "солодкий", price: 200 },
  { name: "Дубовський рожевий", ripening: "125–135 днів", color: "рожевий", taste: "солодкий", price: 150 },
  { name: "Шовковиця", ripening: "95-105 днів", color: "червоний", taste: "солодкий", price: 250 },
  { name: "Взліт", ripening: "115–125 днів", color: "білий", taste: "солодкий", price: 250 },
  { name: "Дамаська Красуня", ripening: "120-125 днів", color: "рожево-червоний", taste: "солодкий", price: 250 },
  { name: "Подарунок Цигульову", ripening: "115-125 днів", color: "жовтий", taste: "солодкий", price: 200 },
  { name: "Басанті", ripening: "95-100 днів", color: "рожевий", taste: "солодкий", price: 200 },
  { name: "Купідон", ripening: "110-115 днів", color: "червоний", taste: "солодкий", price: 250 },
  { name: "Слава Україні", ripening: "100-110 днів", color: "жовтий", taste: "гармонійний", price: 200 },
  { name: "Мускат медовий", ripening: "110-120 днів", color: "жовтий", taste: "мускат", price: 200 },
  { name: "Міланка", ripening: "95-110 днів", color: "жовтий", taste: "мускат", price: 200 },
  { name: "Пам’яті вчителя", ripening: "95-105 днів", color: "червоний", taste: "солодкий", price: 150 },
  { name: "Парфум", ripening: "95-100 днів", color: "білий", taste: "солодкий", price: 200 },
  { name: "Дніпро Сувенір", ripening: "105-110 днів", color: "синьо-фіолетовий", taste: "гармонійний", price: 200 },
  { name: "Флагман", ripening: "105-115 днів", color: "синьо-фіолетовий", taste: "солодкий", price: 200 },
  { name: "Находка Калугіна", ripening: "110-120 днів", color: "червоний", taste: "солодкий", price: 200 },
  { name: "Ефект О.М", ripening: "95-105 днів", color: "рожевий", taste: "солодкий", price: 200 },
  { name: "Стандарт", ripening: "100-110 днів", color: "білий", taste: "солодкий", price: 200 },
  { name: "Азія", ripening: "120–130 днів", color: "жовтий", taste: "солодкий", price: 200 },
  { name: "Манікюр Фінгер", ripening: "120–130 днів", color: "рожевий", taste: "солодкий", price: 200 },
  { name: "Красунчик", ripening: "95-100 днів", color: "жовтий", taste: "мускат", price: 150 },
  { name: "Взлітна смуга", ripening: "120–130 днів", color: "жовтий", taste: "гармонійний", price: 200 },
  { name: "Мелодія", ripening: "125–130 днів", color: "жовтий", taste: "гармонійний", price: 200 },
  { name: "Конвалія/Ландыш", ripening: "125–135 днів", color: "жовтий", taste: "мускат", price: 150 },
  { name: "Дніпровська Рів’єра", ripening: "105-115 днів", color: "рожевий", taste: "гармонійний/мускат", price: 200 },
  { name: "Василіса Прекрасна", ripening: "125–135 днів", color: "жовтий", taste: "гармонійний", price: 200 },
  { name: "Хелена", ripening: "105-110 днів", color: "білий", taste: "мускат", price: 150 },
  { name: "Червона планета", ripening: "100-110 днів", color: "рожевий", taste: "гармонійний", price: 200 }
];

const dataKishMish = [
  { name: "Рататуй", ripening: "125–135 днів", color: "жовто-зелений", taste: "мускат", price: 250 },
  { name: "Аватар", ripening: "125–135 днів", color: "синьо-фіолетовий", taste: "солодкий", price: 250 },
  { name: "Арарат", ripening: "130–140 днів", color: "жовтий", taste: "солодкий", price: 250 },
  { name: "Щелкунчик", ripening: "125–135 днів", color: "рожевий", taste: "солодкий", price: 200 },
  { name: "Хелловін", ripening: "120–130 днів", color: "рожевий", taste: "солодкий", price: 250 },
  { name: "Ася", ripening: "110-120 днів", color: "рожевий", taste: "солодкий", price: 150 },
  { name: "Соломія", ripening: "110-115 днів", color: "жовтий", taste: "солодкий", price: 200 },
  { name: "Ламборгінні", ripening: "125–135 днів", color: "жовтий", taste: "солодкий", price: 250 }
];

function highlightText(text, searchTerm) {
  if (!searchTerm.trim()) return text;
  
  const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  return text.replace(regex, '<span class="highlight">$1</span>');
}

function createCard(index, item, searchTerm = '') {
  const card = document.createElement('div');
  card.className = 'grape-card';
  card.innerHTML = `
    <div class="card-header">
      <div class="card-number">${index}</div>
      <h3 class="card-title">${highlightText(item.name, searchTerm)}</h3>
      <div class="card-price">${highlightText(item.price.toString(), searchTerm)} грн</div>
    </div>
    <div class="card-details">
      <div class="card-detail">
        <div class="card-detail-label">Термін дозрівання</div>
        <div class="card-detail-value">
          <span class="ripening-badge">${highlightText(item.ripening, searchTerm)}</span>
        </div>
      </div>
      <div class="card-detail">
        <div class="card-detail-label">Колір</div>
        <div class="card-detail-value">${highlightText(item.color, searchTerm)}</div>
      </div>
      <div class="card-detail">
        <div class="card-detail-label">Смак</div>
        <div class="card-detail-value">${highlightText(item.taste, searchTerm)}</div>
      </div>
      <div class="card-detail">
        <div class="card-detail-label">Ціна саджанця</div>
        <div class="card-detail-value"><strong>${highlightText(item.price.toString(), searchTerm)} грн</strong></div>
      </div>
    </div>
  `;
  return card;
}

let currentFilter = 'all';
let currentFilters = {
  name: '',
  daysMin: '',
  daysMax: '',
  colors: [],
  tastes: [],
  priceMin: '',
  priceMax: ''
};

function extractDaysFromRipening(ripening) {
  const matches = ripening.match(/\d+/g);
  if (matches && matches.length > 0) {
    return Math.min(...matches.map(m => parseInt(m)));
  }
  return 0;
}

function matchesFilters(item) {
  if (currentFilters.name && !item.name.toLowerCase().includes(currentFilters.name.toLowerCase())) {
    return false;
  }
  
  const itemDays = extractDaysFromRipening(item.ripening);
  if (currentFilters.daysMin && itemDays < parseInt(currentFilters.daysMin)) {
    return false;
  }
  if (currentFilters.daysMax && itemDays > parseInt(currentFilters.daysMax)) {
    return false;
  }
  
  if (currentFilters.colors.length > 0) {
    const itemColor = item.color.toLowerCase();
    if (!currentFilters.colors.some(color => {
      const colorLower = color.toLowerCase();
      return itemColor.includes(colorLower) || 
             itemColor.includes(colorLower.replace('ий', 'ій')) ||
             itemColor.includes(colorLower.replace('ий', 'ий'));
    })) {
      return false;
    }
  }
  
  if (currentFilters.tastes.length > 0) {
    const itemTaste = item.taste.toLowerCase();
    if (!currentFilters.tastes.some(taste => itemTaste.includes(taste.toLowerCase()))) {
      return false;
    }
  }
  
  if (currentFilters.priceMin && item.price < parseInt(currentFilters.priceMin)) {
    return false;
  }
  if (currentFilters.priceMax && item.price > parseInt(currentFilters.priceMax)) {
    return false;
  }
  
  return true;
}

function renderTables(filter = '') {
  const allContainer = document.getElementById('cardsAllContainer');
  const kmContainer = document.getElementById('cardsKmContainer');
  const allSection = document.querySelector('.section:first-of-type');
  const kmSection = document.querySelector('.section:last-of-type');
  
  allContainer.innerHTML = '';
  kmContainer.innerHTML = '';

  const normalized = filter.trim().toLowerCase();
  const predicate = (item) => {
    if (normalized) {
      const textMatch = [
        item.name,
        item.ripening,
        item.color,
        item.taste,
        String(item.price)
      ].some(v => String(v).toLowerCase().includes(normalized));
      
      if (!textMatch) return false;
    }
    
    return matchesFilters(item);
  };

  const filteredAll = dataAll.filter(predicate);
  const filteredKm = dataKishMish.filter(predicate);

  if (currentFilter === 'all') {
    allSection.style.display = 'block';
    kmSection.style.display = 'block';
    filteredAll.forEach((item, idx) => allContainer.appendChild(createCard(idx + 1, item, normalized)));
    filteredKm.forEach((item, idx) => kmContainer.appendChild(createCard(idx + 1, item, normalized)));
  } else if (currentFilter === 'kishmish') {
    allSection.style.display = 'none';
    kmSection.style.display = 'block';
    filteredKm.forEach((item, idx) => kmContainer.appendChild(createCard(idx + 1, item, normalized)));
  }

  document.getElementById('countAll').textContent = String(filteredAll.length);
  document.getElementById('countKM').textContent = String(filteredKm.length);
}

function initUI() {
  const input = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const filterSearchBtn = document.getElementById('filterSearchBtn');
  const filterAllBtn = document.getElementById('filterAll');
  const filterKishmishBtn = document.getElementById('filterKishmish');
  const contactBtn = document.getElementById('contactBtn');
  const modal = document.getElementById('contactModal');
  const filterModal = document.getElementById('filterModal');
  const modalClose = document.querySelector('.modal-close');
  const closeModalBtn = document.getElementById('closeModal');
  const closeFilterModalBtn = document.getElementById('closeFilterModal');
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');
  const applyFiltersBtn = document.getElementById('applyFiltersBtn');
  
  input.addEventListener('input', () => renderTables(input.value));
  
  clearSearchBtn.addEventListener('click', () => {
    input.value = '';
    renderTables('');
    input.focus();
  });
  
  filterSearchBtn.addEventListener('click', () => {
    filterModal.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
  
  filterAllBtn.addEventListener('click', () => {
    currentFilter = 'all';
    filterAllBtn.classList.add('active');
    filterKishmishBtn.classList.remove('active');
    renderTables(input.value);
  });
  
  filterKishmishBtn.addEventListener('click', () => {
    currentFilter = 'kishmish';
    filterKishmishBtn.classList.add('active');
    filterAllBtn.classList.remove('active');
    renderTables(input.value);
  });
  
  contactBtn.addEventListener('click', () => {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  });
  
  modalClose.addEventListener('click', closeModal);
  closeModalBtn.addEventListener('click', closeModal);
  
  closeFilterModalBtn.addEventListener('click', closeFilterModal);
  
  clearFiltersBtn.addEventListener('click', () => {
    currentFilters = {
      name: '',
      daysMin: '',
      daysMax: '',
      colors: [],
      tastes: [],
      priceMin: '',
      priceMax: ''
    };
    
    document.getElementById('filterName').value = '';
    document.getElementById('filterDaysMin').value = '';
    document.getElementById('filterDaysMax').value = '';
    document.getElementById('filterPriceMin').value = '';
    document.getElementById('filterPriceMax').value = '';
    
    document.querySelectorAll('.filter-checkbox').forEach(checkbox => {
      checkbox.checked = false;
    });
    
    saveFiltersToStorage();
    updateFilterButton();
    renderTables(input.value);
  });
  
  applyFiltersBtn.addEventListener('click', () => {
    applyFiltersBtn.textContent = 'Застосовується...';
    applyFiltersBtn.disabled = true;
    
    currentFilters.name = document.getElementById('filterName').value;
    currentFilters.daysMin = document.getElementById('filterDaysMin').value;
    currentFilters.daysMax = document.getElementById('filterDaysMax').value;
    currentFilters.priceMin = document.getElementById('filterPriceMin').value;
    currentFilters.priceMax = document.getElementById('filterPriceMax').value;
    
    currentFilters.colors = [];
    document.querySelectorAll('.filter-checkbox[value*="білий"], .filter-checkbox[value*="жовтий"], .filter-checkbox[value*="рожевий"], .filter-checkbox[value*="червоний"], .filter-checkbox[value*="фіолетовий"], .filter-checkbox[value*="синій"]').forEach(checkbox => {
      if (checkbox.checked) {
        currentFilters.colors.push(checkbox.value);
      }
    });
    
    currentFilters.tastes = [];
    document.querySelectorAll('.filter-checkbox[value*="солодкий"], .filter-checkbox[value*="гармонійний"], .filter-checkbox[value*="мускат"]').forEach(checkbox => {
      if (checkbox.checked) {
        currentFilters.tastes.push(checkbox.value);
      }
    });
    
    saveFiltersToStorage();
    updateFilterButton();
    renderTables(input.value);
    
    setTimeout(() => {
      closeFilterModal();
      applyFiltersBtn.textContent = 'Застосувати';
      applyFiltersBtn.disabled = false;
    }, 100);
  });
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  filterModal.addEventListener('click', (e) => {
    if (e.target === filterModal) {
      closeFilterModal();
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal.classList.contains('show')) {
        closeModal();
      } else if (filterModal.classList.contains('show')) {
        closeFilterModal();
      }
    }
  });
  
  loadFiltersFromStorage();
  
  renderTables('');
  updateFilterButton();
  document.getElementById('year').textContent = new Date().getFullYear();
}

function closeModal() {
  const modal = document.getElementById('contactModal');
  modal.classList.remove('show');
  document.body.style.overflow = '';
}

function closeFilterModal() {
  const filterModal = document.getElementById('filterModal');
  filterModal.classList.remove('show');
  document.body.style.overflow = '';
}

function updateFilterButton() {
  const filterBtn = document.getElementById('filterSearchBtn');
  const activeFiltersCount = getActiveFiltersCount();
  
  if (activeFiltersCount > 0) {
    filterBtn.classList.add('has-active-filters');
    filterBtn.setAttribute('data-count', activeFiltersCount);
  } else {
    filterBtn.classList.remove('has-active-filters');
    filterBtn.removeAttribute('data-count');
  }
}

function getActiveFiltersCount() {
  let count = 0;
  
  if (currentFilters.name) count++;
  if (currentFilters.daysMin || currentFilters.daysMax) count++;
  if (currentFilters.colors.length > 0) count++;
  if (currentFilters.tastes.length > 0) count++;
  if (currentFilters.priceMin || currentFilters.priceMax) count++;
  
  return count;
}

function saveFiltersToStorage() {
  localStorage.setItem('grapeFilters', JSON.stringify(currentFilters));
}

function loadFiltersFromStorage() {
  const saved = localStorage.getItem('grapeFilters');
  if (saved) {
    try {
      currentFilters = JSON.parse(saved);
      applyFiltersToForm();
    } catch (e) {
      console.warn('Ошибка загрузки фильтров из localStorage:', e);
    }
  }
}

function applyFiltersToForm() {
  document.getElementById('filterName').value = currentFilters.name || '';
  document.getElementById('filterDaysMin').value = currentFilters.daysMin || '';
  document.getElementById('filterDaysMax').value = currentFilters.daysMax || '';
  document.getElementById('filterPriceMin').value = currentFilters.priceMin || '';
  document.getElementById('filterPriceMax').value = currentFilters.priceMax || '';
  
  document.querySelectorAll('.filter-checkbox').forEach(checkbox => {
    checkbox.checked = false;
  });
  
  currentFilters.colors.forEach(color => {
    const checkbox = document.querySelector(`.filter-checkbox[value="${color}"]`);
    if (checkbox) checkbox.checked = true;
  });
  
  currentFilters.tastes.forEach(taste => {
    const checkbox = document.querySelector(`.filter-checkbox[value="${taste}"]`);
    if (checkbox) checkbox.checked = true;
  });
}

window.addEventListener('DOMContentLoaded', initUI);