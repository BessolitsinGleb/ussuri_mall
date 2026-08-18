/* =========================================================================
   УССУРИ МОЛЛ — сайт-директория ТЦ
   -------------------------------------------------------------------------
   Как редактировать данные:
   1. RAW_SHOPS — список магазинов: [название, категория, этаж, id зоны].
      Названия и категории найдены в открытых источниках (обзоры и каталоги
      ТЦ «Уссури Молл», г. Уссурийск). Точной схемы расположения магазинов
      внутри здания в открытом доступе нет, поэтому этаж и зона на плане —
      условное распределение по смыслу (аптеки/парфюмерия рядом, фудкорт
      рядом и т.д.). Поправьте floor/zone у любой строки, если знаете точное
      расположение — карта пересчитается автоматически.
   2. ZONES — зоны (блоки) на плане этажа: id должен совпадать с зоной у
      магазинов и с именем grid-area в style.css (.zone-grid--floor1/2).
   3. Карточка каждого магазина (описание/контакты/режим работы/сайт) —
      это блоки-заглушки в index.html (#shop-modal), сайт их не заполняет
      автоматически специально, чтобы вы могли вписать реальные данные.
   4. Фото — placeholder-блоки. Путь для будущей картинки магазина хранится
      в shop.image (images/shops/<slug>.jpg) и просто отображается как
      подсказка в карточке — сами файлы изображений сайт не ищет и не грузит.
   ========================================================================= */

// ---------------------------------------------------------------------
// Категории каталога
// ---------------------------------------------------------------------
const CATEGORIES = [
  "Одежда",
  "Обувь и аксессуары",
  "Красота и здоровье",
  "Ювелирные изделия",
  "Электроника и связь",
  "Продукты и кулинария",
  "Товары для дома",
  "Детские товары",
  "Книги и подарки",
  "Фудкорт",
  "Спорттовары",
  "Услуги",
];

// ---------------------------------------------------------------------
// Зоны на плане этажей
// tint: 'orange' | 'blue' | 'atrium' — влияет только на оформление блока
// ---------------------------------------------------------------------
const ZONES = [
  { id: "sport", floor: 1, title: "Спортивные товары", tint: "orange" },
  { id: "electronics", floor: 1, title: "Электроника и связь", tint: "blue" },
  { id: "grocery", floor: 1, title: "Продукты и кулинария", tint: "orange" },
  { id: "shoes", floor: 1, title: "Обувь и аксессуары", tint: "blue" },
  {
    id: "atrium1",
    floor: 1,
    title: "Центральный холл",
    tint: "atrium",
    isAtrium: true,
  },
  { id: "beauty", floor: 1, title: "Красота и здоровье", tint: "blue" },
  { id: "services", floor: 1, title: "Услуги и сервисы", tint: "orange" },
  { id: "jewelry", floor: 1, title: "Ювелирная галерея", tint: "orange" },

  { id: "kidsanchor", floor: 2, title: "Детский мир", tint: "orange" },
  { id: "fashion", floor: 2, title: "Галерея моды", tint: "blue" },
  {
    id: "atrium2",
    floor: 2,
    title: "Зона отдыха",
    tint: "atrium",
    isAtrium: true,
  },
  {
    id: "kidsplay",
    floor: 2,
    title: "Детские товары и развлечения",
    tint: "orange",
  },
  { id: "books", floor: 2, title: "Книги и подарки", tint: "blue" },
  { id: "foodcourt", floor: 2, title: "Фудкорт", tint: "orange" },
  { id: "home", floor: 2, title: "Товары для дома", tint: "blue" },
];

// ---------------------------------------------------------------------
// Магазины: [название, категория, этаж, зона]
// Обновлённый актуальный список (этаж указан для каждого магазина отдельно —
// в одной и той же зоне-категории могут быть магазины и с 1, и со 2 этажа).
// ---------------------------------------------------------------------
const RAW_SHOPS = [
  ["Спортмастер", "Спорттовары", 2, "sport"],

  ["DNS", "Электроника и связь", 2, "electronics"],
  ["Мегафон", "Электроника и связь", 1, "electronics"],
  ["Yota", "Электроника и связь", 1, "electronics"],

  ["Самбери", "Продукты и кулинария", 1, "grocery"],
  ["Snax", "Продукты и кулинария", 1, "grocery"],
  ["Сладкий бум", "Продукты и кулинария", 2, "grocery"],
  ["Восточные сладости", "Продукты и кулинария", 1, "grocery"],

  ["Про_Бельё", "Обувь и аксессуары", 1, "shoes"],
  ["Respect", "Обувь и аксессуары", 1, "shoes"],
  ["Хозяин Барин", "Обувь и аксессуары", 1, "shoes"],
  ["Lolita BOTTI", "Обувь и аксессуары", 1, "shoes"],
  ["С нами ТЕПЛО", "Обувь и аксессуары", 1, "shoes"],
  ["Лучшее время", "Обувь и аксессуары", 1, "shoes"],
  ["Miprofi", "Обувь и аксессуары", 1, "shoes"],

  ["Аптека25.рф", "Красота и здоровье", 1, "beauty"],
  ["Ортомед", "Красота и здоровье", 1, "beauty"],
  ["Рив Гош", "Красота и здоровье", 1, "beauty"],
  ["Первый Парфюмерный", "Красота и здоровье", 1, "beauty"],
  ["HANABI", "Красота и здоровье", 1, "beauty"],
  ["Айкрафт Оптика", "Красота и здоровье", 1, "beauty"],
  ["Muslim", "Красота и здоровье", 1, "beauty"],
  ["Markin's", "Красота и здоровье", 1, "beauty"],

  ["Белый Кролик", "Услуги", 1, "services"],
  ["BRONZA", "Услуги", 1, "services"],
  ["Два Ключа", "Услуги", 1, "services"],
  ["Sip coffee club", "Услуги", 1, "services"],

  ["585 Золотой", "Ювелирные изделия", 1, "jewelry"],
  ["Sunlight", "Ювелирные изделия", 1, "jewelry"],
  ["Золото VIP", "Ювелирные изделия", 1, "jewelry"],

  [
    "Банкоматы (Сбербанк, ВТБ, Т-банк, Газпромбанк, Примсвязьбанк, Примсоцбанк)",
    "Услуги",
    1,
    "atrium1",
  ],

  ["Детский мир", "Детские товары", 2, "kidsanchor"],

  ["Terranova", "Одежда", 1, "fashion"],
  ["Demix", "Одежда", 1, "fashion"],
  ["O'stin", "Одежда", 2, "fashion"],
  ["Befree", "Одежда", 1, "fashion"],
  ["Love Republic", "Одежда", 1, "fashion"],
  ["Zarina", "Одежда", 1, "fashion"],
  ["FunDay", "Одежда", 2, "fashion"],
  ["M_POEM", "Одежда", 1, "fashion"],
  ["Calzedonia", "Одежда", 1, "fashion"],
  ["Lexmer", "Одежда", 1, "fashion"],

  ["Sela moms & monsters", "Детские товары", 1, "kidsplay"],
  ["Kid's sorner", "Детские товары", 2, "kidsplay"],
  ["Детская Арт-студия «ФАН ЧУЛАН»", "Детские товары", 2, "kidsplay"],
  ["Bricobilandia", "Детские товары", 2, "kidsplay"],
  ["Аркадные автоматы", "Детские товары", 2, "kidsplay"],
  ["White pool", "Детские товары", 2, "kidsplay"],

  ["Читай город", "Книги и подарки", 2, "books"],
  ["Travayc", "Книги и подарки", 1, "books"],

  ["Rostic's", "Фудкорт", 2, "foodcourt"],
  ["Миринэ", "Фудкорт", 2, "foodcourt"],
  ["ICHIBAN KARE", "Фудкорт", 2, "foodcourt"],
  ["Белый Барашка", "Фудкорт", 2, "foodcourt"],
  ["Bubble house", "Фудкорт", 2, "foodcourt"],
  ["Паста/Пицца", "Фудкорт", 2, "foodcourt"],
  ["Десерт-кафе", "Фудкорт", 2, "foodcourt"],
  ["33 Пингвина", "Фудкорт", 2, "foodcourt"],

  ["Верена Мебель", "Товары для дома", 1, "home"],
];

// ---------------------------------------------------------------------
// Транслитерация для путей к изображениям (images/shops/<slug>.jpg)
// ---------------------------------------------------------------------
function slugify(str) {
  const map = {
    а: "a",
    б: "b",
    в: "v",
    г: "g",
    д: "d",
    е: "e",
    ё: "e",
    ж: "zh",
    з: "z",
    и: "i",
    й: "y",
    к: "k",
    л: "l",
    м: "m",
    н: "n",
    о: "o",
    п: "p",
    р: "r",
    с: "s",
    т: "t",
    у: "u",
    ф: "f",
    х: "h",
    ц: "c",
    ч: "ch",
    ш: "sh",
    щ: "sch",
    ъ: "",
    ы: "y",
    ь: "",
    э: "e",
    ю: "yu",
    я: "ya",
    " ": "-",
  };
  return str
    .toLowerCase()
    .split("")
    .map((ch) => (map[ch] !== undefined ? map[ch] : ch))
    .join("")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// ---------------------------------------------------------------------
// Сборка итогового списка магазинов: id, код юнита (как на директории ТЦ),
// путь к зоне/этажу, путь к заглушке фото.
// ---------------------------------------------------------------------
const ZONES_BY_ID = Object.fromEntries(ZONES.map((z) => [z.id, z]));
const floorCounters = {};

const SHOPS = RAW_SHOPS.map((row, index) => {
  const [name, category, floor, zone] = row;
  floorCounters[floor] = (floorCounters[floor] || 0) + 1;
  const code = `${floor}.${String(floorCounters[floor]).padStart(2, "0")}`;
  const zoneObj = ZONES_BY_ID[zone];
  return {
    id: index + 1,
    name,
    category,
    floor,
    zone,
    zoneTitle: zoneObj ? zoneObj.title : "",
    code,
    image: `images/shops/${slugify(name) || "shop-" + (index + 1)}.jpg`,
  };
});

const ICON_CAMERA =
  '<svg viewBox="0 0 24 24" class="img-placeholder__icon" aria-hidden="true">' +
  '<path d="M9.4 3h5.2l1 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3.4l1-2ZM12 8a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z"/>' +
  "</svg>";

// -------------------------------------------------------------------
// Автоподстановка картинок: если по пути из data-img-path реально лежит
// файл — заглушка заменяется на него автоматически, ничего в коде
// прописывать не нужно, достаточно положить файл по указанному пути
// (например images/shops/sportmaster.jpg или images/mall/hero.jpg).
// Если файла нет — просто остаётся декоративная заглушка.
// -------------------------------------------------------------------
function hydrateImagePlaceholders(root) {
  const scope = root || document;
  scope.querySelectorAll(".img-placeholder[data-img-path]").forEach((el) => {
    const path = el.dataset.imgPath;
    if (!path) return;
    const probe = new Image();
    probe.onload = () => {
      el.style.backgroundImage = `url("${path}")`;
      el.classList.add("has-image");
    };
    probe.onerror = () => {
      el.style.backgroundImage = "";
      el.classList.remove("has-image");
    };
    probe.src = path;
  });
}

// =========================================================================
// Инициализация
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initBurger();
  renderFloorMaps();
  initFloorSwitch();
  initMapDelegation();
  initCatalog();
  initModal();
  hydrateImagePlaceholders(document); // подхватит hero, галерею и т.д. на вкладке «О ТЦ»
});

// -------------------------------------------------------------------
// Вкладки в шапке
// -------------------------------------------------------------------
function initTabs() {
  const navButtons = document.querySelectorAll(".main-nav [data-tab]");
  const panels = document.querySelectorAll(".tab-panel");

  function activate(tab) {
    navButtons.forEach((btn) => {
      const isActive = btn.dataset.tab === tab;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== `tab-${tab}`;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    closeBurger();
  }

  navButtons.forEach((btn) =>
    btn.addEventListener("click", () => activate(btn.dataset.tab)),
  );

  document.querySelectorAll("[data-tab-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      activate(link.dataset.tabLink);
    });
  });
}

// -------------------------------------------------------------------
// Мобильное меню (бургер)
// -------------------------------------------------------------------
function initBurger() {
  const burger = document.getElementById("burger-btn");
  const nav = document.querySelector(".main-nav");
  if (!burger || !nav) return;
  burger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });
}

function closeBurger() {
  const burger = document.getElementById("burger-btn");
  const nav = document.querySelector(".main-nav");
  if (!burger || !nav) return;
  nav.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}

// -------------------------------------------------------------------
// Карта ТЦ: рендер зон по этажам
// -------------------------------------------------------------------
function renderFloorMaps() {
  [1, 2].forEach((floor) => {
    const container = document.getElementById(`zone-grid-${floor}`);
    if (!container) return;
    container.innerHTML = "";

    // зоны показываются на том этаже, где реально есть хотя бы один магазин
    // (одна и та же категория/зона может встречаться на обоих этажах)
    const zoneIdsWithShops = [
      ...new Set(SHOPS.filter((s) => s.floor === floor).map((s) => s.zone)),
    ];
    // + декоративные атриумы (эскалаторы), они закреплены за своим этажом всегда
    const atriumZoneIds = ZONES.filter(
      (z) => z.isAtrium && z.floor === floor,
    ).map((z) => z.id);
    const zoneIds = [...new Set([...zoneIdsWithShops, ...atriumZoneIds])];

    zoneIds.forEach((zoneId) => {
      const zone = ZONES_BY_ID[zoneId];
      if (!zone) return;
      const shopsInZone = SHOPS.filter(
        (s) => s.floor === floor && s.zone === zoneId,
      );
      container.appendChild(renderZoneEl(zone, shopsInZone));
    });
  });
}

function renderZoneEl(zone, shops) {
  const el = document.createElement("div");
  const isSingle = !zone.isAtrium && shops.length === 1;
  el.className = [
    "zone",
    `zone--${zone.tint}`,
    zone.isAtrium ? "zone--atrium" : "",
    isSingle ? "zone--single" : "",
  ]
    .filter(Boolean)
    .join(" ");
  el.style.gridArea = zone.id;

  let html = `<h3 class="zone__title">${zone.title}</h3>`;

  if (zone.isAtrium) {
    html += `<div class="zone__atrium-icon" aria-hidden="true">⇅</div>`;
    html += `<p class="zone__atrium-label">Эскалаторы · лифт · инфостойка</p>`;
    if (shops.length) {
      html += `<div class="zone__chips">${shops.map(shopChipHTML).join("")}</div>`;
    }
  } else if (isSingle) {
    html += `<button type="button" class="zone__anchor-btn" data-shop-id="${shops[0].id}">
        <span>${shops[0].name}</span>
        <span class="zone__anchor-code">${shops[0].code}</span>
      </button>`;
  } else {
    html += `<div class="zone__chips">${shops.map(shopChipHTML).join("")}</div>`;
  }

  el.innerHTML = html;
  return el;
}

function shopChipHTML(shop) {
  return `<button type="button" class="shop-chip" data-shop-id="${shop.id}" title="Юнит ${shop.code}">${shop.name}</button>`;
}

function initMapDelegation() {
  document.querySelectorAll(".zone-grid").forEach((grid) => {
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-shop-id]");
      if (btn) openShopModal(Number(btn.dataset.shopId));
    });
  });
}

// -------------------------------------------------------------------
// Переключатель этажей на карте
// -------------------------------------------------------------------
function initFloorSwitch() {
  const buttons = document.querySelectorAll(".floor-switch__btn");
  const map1 = document.getElementById("floor-map-1");
  const map2 = document.getElementById("floor-map-2");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const floor = btn.dataset.floor;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      if (map1) map1.hidden = floor !== "1";
      if (map2) map2.hidden = floor !== "2";
    });
  });
}

// -------------------------------------------------------------------
// Каталог магазинов
// -------------------------------------------------------------------
const catalogState = { category: "all", floor: "all", search: "" };

function initCatalog() {
  renderCategoryFilters();
  initFloorFilter();

  const searchInput = document.getElementById("catalog-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      catalogState.search = e.target.value.trim().toLowerCase();
      renderCatalogGrid();
    });
  }

  const grid = document.getElementById("catalog-grid");
  if (grid) {
    grid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-shop-id]");
      if (card) openShopModal(Number(card.dataset.shopId));
    });
    grid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest("[data-shop-id]");
      if (card) {
        e.preventDefault();
        openShopModal(Number(card.dataset.shopId));
      }
    });
  }

  renderCatalogGrid();
}

function renderCategoryFilters() {
  const wrap = document.getElementById("catalog-category-filters");
  if (!wrap) return;
  const items = ["all", ...CATEGORIES];
  wrap.innerHTML = items
    .map(
      (cat) =>
        `<button type="button" class="chip${cat === "all" ? " active" : ""}" data-category="${cat}">${
          cat === "all" ? "Все категории" : cat
        }</button>`,
    )
    .join("");
  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    catalogState.category = btn.dataset.category;
    wrap
      .querySelectorAll(".chip")
      .forEach((c) => c.classList.toggle("active", c === btn));
    renderCatalogGrid();
  });
}

function initFloorFilter() {
  const wrap = document.getElementById("catalog-floor-filter");
  if (!wrap) return;
  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-floor]");
    if (!btn) return;
    catalogState.floor = btn.dataset.floor;
    wrap
      .querySelectorAll(".chip")
      .forEach((c) => c.classList.toggle("active", c === btn));
    renderCatalogGrid();
  });
}

function renderCatalogGrid() {
  const grid = document.getElementById("catalog-grid");
  const countEl = document.getElementById("catalog-count");
  if (!grid) return;

  const filtered = SHOPS.filter((s) => {
    if (catalogState.category !== "all" && s.category !== catalogState.category)
      return false;
    if (catalogState.floor !== "all" && String(s.floor) !== catalogState.floor)
      return false;
    if (
      catalogState.search &&
      !s.name.toLowerCase().includes(catalogState.search)
    )
      return false;
    return true;
  });

  if (countEl) {
    countEl.textContent = `Найдено магазинов: ${filtered.length}`;
  }

  grid.innerHTML =
    filtered.map(shopCardHTML).join("") ||
    `<p class="catalog-empty">Ничего не найдено. Попробуйте изменить фильтры или запрос.</p>`;

  hydrateImagePlaceholders(grid);
}

function shopCardHTML(shop) {
  return `
  <article class="shop-card" data-shop-id="${shop.id}" tabindex="0" role="button" aria-label="Открыть карточку магазина ${shop.name}">
    <div class="shop-card__photo img-placeholder" data-img-path="${shop.image}">
      ${ICON_CAMERA}
      <span class="img-placeholder__label">Фото магазина</span>
    </div>
    <div class="shop-card__body">
      <div class="shop-card__top">
        <span class="unit-code">${shop.code}</span>
        <span class="badge badge--category">${shop.category}</span>
      </div>
      <h3 class="shop-card__name">${shop.name}</h3>
      <p class="shop-card__meta">${shop.floor} этаж · ${shop.zoneTitle}</p>
      <span class="shop-card__link">Подробнее →</span>
    </div>
  </article>`;
}

// -------------------------------------------------------------------
// Карточка магазина (модальное окно)
// -------------------------------------------------------------------
let lastFocusedEl = null;

function initModal() {
  const overlay = document.getElementById("shop-modal");
  const closeBtn = document.getElementById("shop-modal-close");
  if (!overlay || !closeBtn) return;

  closeBtn.addEventListener("click", closeShopModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeShopModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeShopModal();
  });
}

function openShopModal(id) {
  const shop = SHOPS.find((s) => s.id === id);
  const overlay = document.getElementById("shop-modal");
  if (!shop || !overlay) return;

  lastFocusedEl = document.activeElement;

  setText("shop-modal-category", shop.category);
  setText("shop-modal-floor", `${shop.floor} этаж`);
  setText("shop-modal-code", `Юнит ${shop.code}`);
  setText("shop-modal-title", shop.name);
  setText("shop-modal-zone", `${shop.floor} этаж · зона «${shop.zoneTitle}»`);
  setText("shop-modal-photo-path", shop.image);

  const photoEl = document.getElementById("shop-modal-photo");
  if (photoEl) {
    photoEl.classList.remove("has-image");
    photoEl.style.backgroundImage = "";
    photoEl.dataset.imgPath = shop.image;
    hydrateImagePlaceholders(photoEl.parentElement);
  }

  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("open"));
  document.body.classList.add("no-scroll");

  const closeBtn = document.getElementById("shop-modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeShopModal() {
  const overlay = document.getElementById("shop-modal");
  if (!overlay) return;
  overlay.classList.remove("open");
  document.body.classList.remove("no-scroll");
  window.setTimeout(() => {
    overlay.hidden = true;
  }, 180);
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
