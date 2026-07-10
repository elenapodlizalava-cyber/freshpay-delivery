(function () {
  "use strict";

  const config = window.FRESHPAY_CONFIG || {};

  let categories = [
    { id: "hits", name: "Хиты" },
    { id: "fruits", name: "Фрукты" },
    { id: "sweet", name: "Сладкое" },
    { id: "vegetables", name: "Овощи" },
    { id: "ready", name: "Готовая еда" },
    { id: "drinks", name: "Напитки" },
    { id: "farm", name: "Фермерское" },
    { id: "snacks", name: "Снеки" }
  ];

  let stores = [
    { id: "center", name: "FreshPay Market Центр", address: "ул. Ленина, 5", eta: "12-16 мин", lat: 54.7351, lng: 55.9587 },
    { id: "green", name: "FreshPay Market Зеленая роща", address: "ул. Менделеева, 137", eta: "18-24 мин", lat: 54.7122, lng: 56.0014 },
    { id: "prospect", name: "FreshPay Market Проспект", address: "пр-т Октября, 34", eta: "22-28 мин", lat: 54.7721, lng: 56.0375 },
    { id: "south", name: "FreshPay Market Южный", address: "ул. Софьи Перовской, 52", eta: "25-32 мин", lat: 54.7002, lng: 55.9983 }
  ];

  let products = [
    product("mango", "fruits", "Манго спелое", "Сладкое манго, цена за 1 кг", 54900, "₽/кг", true, 18, "https://static.vecteezy.com/system/resources/previews/036/498/569/non_2x/ai-generated-mango-fruit-isolated-on-transparent-background-free-png.png"),
    product("blueberry", "fruits", "Голубика", "Упругая ягода, цена за 100 г", 15900, "₽/100 г", true, 12, "https://static.vecteezy.com/system/resources/previews/048/843/105/non_2x/blueberries-isolated-on-transparent-background-png.png"),
    product("banana", "fruits", "Бананы", "Ровная связка, цена за 1 кг", 13900, "₽/кг", false, 0, "https://static.vecteezy.com/system/resources/previews/029/200/077/non_2x/banana-transparent-background-free-png.png"),
    product("apple", "fruits", "Яблоки Pink Lady", "Хрустящие яблоки, цена за 1 кг", 24900, "₽/кг", true, 8, "https://static.vecteezy.com/system/resources/previews/029/200/146/non_2x/apple-transparent-background-free-png.png"),
    product("grape", "fruits", "Виноград зеленый", "Сладкий виноград, цена за 1 кг", 38900, "₽/кг", false, 0, "https://static.vecteezy.com/system/resources/previews/029/200/234/non_2x/grape-transparent-background-free-png.png"),
    product("orange", "fruits", "Апельсины", "Сочные апельсины, цена за 1 кг", 21900, "₽/кг", false, 0, "https://static.vecteezy.com/system/resources/previews/029/200/164/non_2x/orange-transparent-background-free-png.png"),

    product("eclair", "sweet", "Эклер ванильный", "Заварное тесто и натуральная ваниль", 17900, "₽/шт.", true, 21, "https://static.vecteezy.com/system/resources/previews/044/813/085/non_2x/eclair-dessert-isolated-on-transparent-background-png.png"),
    product("cheesecake", "sweet", "Чизкейк Нью-Йорк", "Кремовый кусок чизкейка", 25900, "₽/шт.", true, 10, "https://static.vecteezy.com/system/resources/previews/044/812/996/non_2x/cheesecake-dessert-isolated-on-transparent-background-png.png"),
    product("macaron", "sweet", "Макарон ассорти", "Коробка из 6 штук", 49900, "₽/уп.", false, 0, "https://static.vecteezy.com/system/resources/previews/042/587/941/non_2x/macarons-isolated-on-transparent-background-png.png"),
    product("chocolate", "sweet", "Шоколад темный", "Плитка 72%", 18900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/478/774/non_2x/chocolate-bar-isolated-on-transparent-background-png.png"),

    product("avocado", "vegetables", "Авокадо Hass", "Плотный зрелый авокадо", 19900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/029/200/202/non_2x/avocado-transparent-background-free-png.png"),
    product("tomato", "vegetables", "Томаты черри", "Цена за 250 г", 22900, "₽/уп.", true, 9, "https://static.vecteezy.com/system/resources/previews/029/200/267/non_2x/tomato-transparent-background-free-png.png"),
    product("cucumber", "vegetables", "Огурцы короткие", "Цена за 1 кг", 18900, "₽/кг", false, 0, "https://static.vecteezy.com/system/resources/previews/029/200/230/non_2x/cucumber-transparent-background-free-png.png"),
    product("carrot", "vegetables", "Морковь мытая", "Цена за 1 кг", 8900, "₽/кг", false, 0, "https://static.vecteezy.com/system/resources/previews/029/200/215/non_2x/carrot-transparent-background-free-png.png"),

    product("salmon-bowl", "ready", "Боул с лососем", "Рис, лосось, эдамаме, манго-соус", 48900, "₽/шт.", true, 15, "https://static.vecteezy.com/system/resources/previews/047/915/468/non_2x/poke-bowl-isolated-on-transparent-background-png.png"),
    product("caesar", "ready", "Цезарь с курицей", "Салат с соусом и пармезаном", 35900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/392/non_2x/caesar-salad-isolated-on-transparent-background-png.png"),
    product("rolls", "ready", "Роллы сет", "12 роллов с лососем", 69900, "₽/уп.", true, 11, "https://static.vecteezy.com/system/resources/previews/046/861/683/non_2x/sushi-rolls-isolated-on-transparent-background-png.png"),
    product("sandwich", "ready", "Сэндвич индейка", "Цельнозерновой хлеб и соус", 27900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/464/non_2x/sandwich-isolated-on-transparent-background-png.png"),
    product("soup", "ready", "Том ям", "Суп 350 мл", 42900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/476/non_2x/soup-bowl-isolated-on-transparent-background-png.png"),

    product("matcha", "drinks", "Матча латте", "Охлажденный напиток 300 мл", 24900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/446/non_2x/iced-matcha-latte-isolated-on-transparent-background-png.png"),
    product("water", "drinks", "Вода негазированная", "Бутылка 1 л", 7900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/421/non_2x/water-bottle-isolated-on-transparent-background-png.png"),
    product("juice", "drinks", "Сок апельсиновый", "Свежий сок 500 мл", 21900, "₽/шт.", true, 7, "https://static.vecteezy.com/system/resources/previews/047/915/430/non_2x/orange-juice-isolated-on-transparent-background-png.png"),
    product("coffee", "drinks", "Cold brew", "Кофе 330 мл", 19900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/425/non_2x/iced-coffee-isolated-on-transparent-background-png.png"),

    product("curd", "farm", "Творог фермерский", "Упаковка 350 г", 21900, "₽/уп.", true, 9, "https://static.vecteezy.com/system/resources/previews/047/915/504/non_2x/cottage-cheese-isolated-on-transparent-background-png.png"),
    product("milk", "farm", "Молоко 3,2%", "Фермерское молоко 1 л", 14900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/428/non_2x/milk-bottle-isolated-on-transparent-background-png.png"),
    product("eggs", "farm", "Яйца С0", "10 штук", 18900, "₽/уп.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/427/non_2x/eggs-isolated-on-transparent-background-png.png"),
    product("honey", "farm", "Мед липовый", "Банка 250 г", 32900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/500/non_2x/honey-jar-isolated-on-transparent-background-png.png"),

    product("chips", "snacks", "Чипсы морская соль", "Пачка 120 г", 17900, "₽/шт.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/486/non_2x/potato-chips-isolated-on-transparent-background-png.png"),
    product("nuts", "snacks", "Миндаль жареный", "Цена за 100 г", 18900, "₽/100 г", true, 6, "https://static.vecteezy.com/system/resources/previews/047/915/488/non_2x/almonds-isolated-on-transparent-background-png.png"),
    product("granola", "snacks", "Гранола", "Пакет 300 г", 27900, "₽/уп.", false, 0, "https://static.vecteezy.com/system/resources/previews/047/915/502/non_2x/granola-bowl-isolated-on-transparent-background-png.png"),
    product("protein", "snacks", "Батончик протеиновый", "Шоколад и орех", 14900, "₽/шт.", true, 5, "https://static.vecteezy.com/system/resources/previews/047/915/497/non_2x/protein-bar-isolated-on-transparent-background-png.png")
  ];

  const state = {
    category: "hits",
    query: "",
    activeStoreId: "center",
    cart: new Map(),
    walletId: getOrCreateWalletId(),
    user: readSession()
  };

  const $ = (selector) => document.querySelector(selector);
  const categoryNav = $("#categoryNav");
  const productGrid = $("#productGrid");
  const catalogTitle = $("#catalogTitle");
  const storeList = $("#storeList");
  const cartList = $("#cartList");
  const cartCount = $("#cartCount");
  const subtotalValue = $("#subtotalValue");
  const deliveryValue = $("#deliveryValue");
  const serviceValue = $("#serviceValue");
  const totalValue = $("#totalValue");
  const toast = $("#toast");
  const depositModal = $("#depositModal");
  const accountModal = $("#accountModal");
  const qrCanvas = $("#qrCanvas");
  const qrPayload = $("#qrPayload");
  const walletIdInput = $("#walletId");
  const aiDrawer = $("#aiDrawer");
  const scrim = $("#scrim");
  const chatLog = $("#chatLog");
  const chatInput = $("#chatInput");
  const googleStatus = $("#googleStatus");

  function product(id, category, name, description, price, unit, hit, discount, image) {
    return { id, category, name, description, price, unit, hit, discount, image: productPhotoUrl(id, image) };
  }

  function productPhotoUrl(id, fallback) {
    switch (id) {
      case "mango": return "https://images.unsplash.com/photo-1605027990121-cbae9e0642df?auto=format&fit=crop&w=720&q=82";
      case "blueberry": return "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=720&q=82";
      case "banana": return "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=720&q=82";
      case "apple": return "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=720&q=82";
      case "grape": return "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=720&q=82";
      case "orange": return "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&w=720&q=82";
      case "eclair": return "https://images.unsplash.com/photo-1619535860434-cf9b0d496427?auto=format&fit=crop&w=720&q=82";
      case "cheesecake": return "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=720&q=82";
      case "macaron": return "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=720&q=82";
      case "chocolate": return "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=720&q=82";
      case "avocado": return "https://images.unsplash.com/photo-1519162808019-7de1683fa2ad?auto=format&fit=crop&w=720&q=82";
      case "tomato": return "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=720&q=82";
      case "cucumber": return "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=720&q=82";
      case "carrot": return "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=720&q=82";
      case "salmon-bowl": return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=720&q=82";
      case "caesar": return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=720&q=82";
      case "rolls": return "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=720&q=82";
      case "sandwich": return "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=720&q=82";
      case "soup": return "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=720&q=82";
      case "matcha": return "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=720&q=82";
      case "water": return "https://images.unsplash.com/photo-1616118132534-381148898bb4?auto=format&fit=crop&w=720&q=82";
      case "juice": return "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=720&q=82";
      case "coffee": return "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=720&q=82";
      case "curd": return "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=720&q=82";
      case "milk": return "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=720&q=82";
      case "eggs": return "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=720&q=82";
      case "honey": return "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=720&q=82";
      case "chips": return "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=720&q=82";
      case "nuts": return "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=720&q=82";
      case "granola": return "https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?auto=format&fit=crop&w=720&q=82";
      case "protein": return "https://images.unsplash.com/photo-1622484211148-cca9cf67d069?auto=format&fit=crop&w=720&q=82";
      default: return fallback || "https://placehold.co/720x520/f7f7f4/111111?text=FreshPay";
    }
  }

  function normalizeUnit(unit) {
    const value = String(unit || "piece").toLowerCase();
    if (value.includes("100")) return "₽/100 г";
    if (value.includes("kg") || value.includes("кг")) return "₽/кг";
    if (value.includes("pack") || value.includes("уп")) return "₽/уп.";
    return "₽/шт.";
  }

  function normalizeRemoteProducts(items) {
    return items.map((item) => ({
      id: String(item.id),
      category: String(item.categoryID || item.categoryId || item.category || ""),
      name: item.name,
      description: item.description || "Позиция из каталога FreshPay API",
      price: Number(item.priceKopecks ?? item.price ?? 0),
      unit: normalizeUnit(item.unit),
      hit: Boolean(item.isHit ?? item.hit),
      discount: Number(item.discountPercent ?? item.discount ?? 0),
      image: item.imageURL || item.imageUrl || productPhotoUrl(String(item.id), "")
    })).filter((item) => item.id && item.name && item.price > 0);
  }

  function normalizeRemoteCategories(items) {
    const remote = items.map((item) => ({
      id: String(item.id),
      name: item.name || item.slug || "Категория"
    })).filter((item) => item.id);
    return [{ id: "hits", name: "Хиты" }, ...remote];
  }

  function normalizeRemoteStores(items) {
    return items.map((item) => ({
      id: String(item.id),
      name: item.name,
      address: item.address || item.city || "Адрес магазина",
      eta: item.eta || `${item.deliveryETAFromMin || 15}-${item.deliveryETAToMin || 25} мин`,
      lat: Number(item.latitude || item.lat || 54.7351),
      lng: Number(item.longitude || item.lng || 55.9587)
    })).filter((item) => item.id && item.name);
  }

  async function loadRemoteCatalog() {
    const base = String(config.API_BASE_URL || "").replace(/\/$/, "");
    if (!base) return;
    try {
      const [categoryResponse, productResponse, storeResponse] = await Promise.all([
        fetch(`${base}/categories`),
        fetch(`${base}/products`),
        fetch(`${base}/stores?city=${encodeURIComponent("Уфа")}`)
      ]);
      if (!categoryResponse.ok || !productResponse.ok || !storeResponse.ok) return;
      const [remoteCategories, remoteProducts, remoteStores] = await Promise.all([
        categoryResponse.json(),
        productResponse.json(),
        storeResponse.json()
      ]);
      const nextProducts = normalizeRemoteProducts(Array.isArray(remoteProducts) ? remoteProducts : remoteProducts.data || []);
      const nextCategories = normalizeRemoteCategories(Array.isArray(remoteCategories) ? remoteCategories : remoteCategories.data || []);
      const nextStores = normalizeRemoteStores(Array.isArray(remoteStores) ? remoteStores : remoteStores.data || []);
      if (nextProducts.length) products = nextProducts;
      if (nextCategories.length > 1) categories = nextCategories;
      if (nextStores.length) {
        stores = nextStores;
        state.activeStoreId = stores[0].id;
      }
    } catch {
      console.info("FreshPay API is unavailable, using local catalog fallback.");
    }
  }

  function rub(value) {
    return new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency: "RUB",
      maximumFractionDigits: 0
    }).format(Math.round(value / 100));
  }

  function getOrCreateWalletId() {
    const saved = localStorage.getItem("freshpay_wallet_id");
    if (saved) return saved;
    const next = "FP-" + crypto.getRandomValues(new Uint32Array(2)).join("-").slice(0, 12);
    localStorage.setItem("freshpay_wallet_id", next);
    return next;
  }

  function readSession() {
    try {
      return JSON.parse(localStorage.getItem("freshpay_user") || "null");
    } catch {
      return null;
    }
  }

  function writeSession(user) {
    state.user = user;
    localStorage.setItem("freshpay_user", JSON.stringify(user));
    renderAccount();
  }

  function renderAccount() {
    const avatar = $("#accountAvatar");
    const name = $("#accountName");
    const panelAvatar = $("#modalAvatar");
    const panelName = $("#modalAccountName");
    const panelEmail = $("#modalAccountEmail");
    const sideAvatar = $("#accountPanelAvatar");
    const sideName = $("#accountPanelName");
    const sideEmail = $("#accountPanelEmail");
    if (state.user) {
      avatar.textContent = initials(state.user.name || state.user.email);
      name.textContent = state.user.name || "Профиль";
      panelAvatar.textContent = avatar.textContent;
      panelName.textContent = state.user.name || "Профиль FreshPay";
      panelEmail.textContent = state.user.email || "Аккаунт подключен";
      sideAvatar.textContent = avatar.textContent;
      sideName.textContent = state.user.name || "Профиль FreshPay";
      sideEmail.textContent = state.user.email || "Аккаунт подключен";
    } else {
      avatar.textContent = "?";
      name.textContent = "Войти";
      panelAvatar.textContent = "?";
      panelName.textContent = "Гость FreshPay";
      panelEmail.textContent = "Корзина, QR и история будут закреплены за одним профилем";
      sideAvatar.textContent = "?";
      sideName.textContent = "Гость FreshPay";
      sideEmail.textContent = "Войдите, чтобы закрепить корзину";
    }
  }

  function initials(value) {
    return String(value || "FP").split(/\s|@/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join("");
  }

  function renderCategories() {
    categoryNav.innerHTML = categories.map((category) => {
      const count = category.id === "hits" ? products.filter((item) => item.hit).length : products.filter((item) => item.category === category.id).length;
      return `
        <button class="category-button ${state.category === category.id ? "active" : ""}" type="button" data-category="${category.id}">
          <span>${category.name}</span>
          <span>${count}</span>
        </button>
      `;
    }).join("");
  }

  function filteredProducts() {
    return products.filter((item) => {
      const categoryOk = state.category === "hits" ? item.hit : item.category === state.category;
      const queryOk = !state.query || (item.name + " " + item.description).toLowerCase().includes(state.query.toLowerCase());
      return categoryOk && queryOk;
    });
  }

  function renderProducts() {
    const category = categories.find((item) => item.id === state.category);
    catalogTitle.textContent = state.category === "hits" ? "Хиты по нормальной цене" : category.name;
    productGrid.innerHTML = filteredProducts().map((item, index) => `
      <article class="product-card" style="animation-delay:${Math.min(index * 28, 260)}ms">
        ${item.discount ? `<span class="badge">-${item.discount}%</span>` : ""}
        <div class="product-photo">
          <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://placehold.co/420x320/ffffff/111827?text=FreshPay'" />
        </div>
        <div class="product-body">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <div class="product-bottom">
            <span class="price"><strong>${rub(item.price)}</strong><span>${item.unit}</span></span>
            <button class="add-button" type="button" data-add="${item.id}" aria-label="Добавить ${item.name}">+</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function renderStores() {
    storeList.innerHTML = stores.map((store) => `
      <button class="store-item ${store.id === state.activeStoreId ? "active" : ""}" type="button" data-store="${store.id}">
        <strong>${store.name}</strong>
        <span>${store.address} · ${store.eta}</span>
      </button>
    `).join("");
    const active = stores.find((store) => store.id === state.activeStoreId);
    $("#activeStoreName").textContent = active.name;
    $("#aiStoreName").textContent = active.name;
    document.querySelectorAll(".map-pin").forEach((pin) => {
      pin.classList.toggle("active", pin.dataset.storeId === state.activeStoreId);
    });
  }

  function renderCart() {
    const rows = [...state.cart.values()];
    const subtotal = rows.reduce((sum, row) => sum + row.product.price * row.quantity, 0);
    const delivery = subtotal > 0 ? 12900 : 0;
    const service = subtotal > 0 ? 4900 : 0;
    const total = subtotal + delivery + service;

    cartCount.textContent = rows.reduce((sum, row) => sum + row.quantity, 0);
    $("#aiCartSummary").textContent = rows.length ? `${rows.reduce((sum, row) => sum + row.quantity, 0)} товаров · ${rub(total)}` : "0 товаров";
    subtotalValue.textContent = rub(subtotal);
    deliveryValue.textContent = rub(delivery);
    serviceValue.textContent = rub(service);
    totalValue.textContent = rub(total);

    if (!rows.length) {
      cartList.className = "cart-list empty";
      cartList.textContent = "Добавьте товары из каталога";
      return;
    }

    cartList.className = "cart-list";
    cartList.innerHTML = rows.map(({ product: item, quantity }) => `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong>
          <span>${rub(item.price)} ${item.unit}</span>
        </div>
        <div class="qty-control">
          <button type="button" data-dec="${item.id}" aria-label="Убрать ${item.name}">−</button>
          <strong>${quantity}</strong>
          <button type="button" data-inc="${item.id}" aria-label="Добавить ${item.name}">+</button>
        </div>
      </div>
    `).join("");
  }

  function addToCart(productId) {
    const item = products.find((productItem) => productItem.id === productId);
    const current = state.cart.get(productId)?.quantity || 0;
    state.cart.set(productId, { product: item, quantity: current + 1 });
    renderCart();
    showToast(`${item.name} добавлен в корзину`);
    $("#cartCount").animate([{ transform: "scale(1)" }, { transform: "scale(1.2)" }, { transform: "scale(1)" }], { duration: 260, easing: "ease-out" });
  }

  function changeQty(productId, delta) {
    const current = state.cart.get(productId);
    if (!current) return;
    const quantity = current.quantity + delta;
    if (quantity <= 0) state.cart.delete(productId);
    else state.cart.set(productId, { ...current, quantity });
    renderCart();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  function openAi() {
    aiDrawer.classList.add("open");
    aiDrawer.setAttribute("aria-hidden", "false");
    scrim.classList.add("show");
    chatInput.focus();
  }

  function closeAi() {
    aiDrawer.classList.remove("open");
    aiDrawer.setAttribute("aria-hidden", "true");
    scrim.classList.remove("show");
  }

  function sendAiMessage(text) {
    const clean = String(text || chatInput.value).trim();
    if (!clean) return;
    chatLog.insertAdjacentHTML("beforeend", `<div class="message user">${escapeHtml(clean)}</div>`);
    chatInput.value = "";
    setTimeout(() => {
      chatLog.insertAdjacentHTML("beforeend", `<div class="message ai">${answerFor(clean)}</div>`);
      chatLog.scrollTop = chatLog.scrollHeight;
    }, 260);
  }

  function answerFor(text) {
    const lower = text.toLowerCase();
    if (lower.includes("заказ") || lower.includes("где")) return "Заказ привязан к выбранному магазину: " + stores.find((store) => store.id === state.activeStoreId).name + ". После оформления я покажу ETA, состав корзины и следующий статус.";
    if (lower.includes("qr") || lower.includes("пополн")) return "QR в этой версии demo: он кодирует сумму, wallet id и одноразовый nonce. Реального списания денег нет.";
    if (lower.includes("фрукт")) return "Из фруктов сейчас выгодны манго, яблоки Pink Lady и голубика. У манго цена за кг, у голубики за 100 г.";
    if (lower.includes("выгод")) return "Самые выгодные позиции сейчас: эклер -21%, манго -18%, боул с лососем -15%, голубика -12%. Я бы начал с них.";
    if (lower.includes("достав")) return "Доставка считается от выбранного магазина. Самый быстрый сейчас FreshPay Market Центр: 12-16 минут.";
    return "Я могу помочь выбрать товары, объяснить QR пополнение, подсказать магазин рядом и посчитать корзину.";
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
  }

  function generateQR() {
    const amount = Math.max(1, Number($("#depositAmount").value || 0));
    const nonce = crypto.getRandomValues(new Uint32Array(1))[0].toString(16);
    const payload = `freshpay://deposit?wallet=${state.walletId}&amount=${amount}&nonce=${nonce}`;
    walletIdInput.value = state.walletId;
    qrPayload.textContent = payload;
    drawDemoQR(qrCanvas, payload);
  }

  function drawDemoQR(canvas, payload) {
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    const cells = 29;
    const cell = Math.floor(size / cells);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, size, size);
    drawFinder(ctx, 1, 1, cell);
    drawFinder(ctx, cells - 8, 1, cell);
    drawFinder(ctx, 1, cells - 8, cell);
    let seed = 0;
    for (let i = 0; i < payload.length; i++) seed = (seed * 31 + payload.charCodeAt(i)) >>> 0;
    for (let y = 0; y < cells; y++) {
      for (let x = 0; x < cells; x++) {
        if (isFinderArea(x, y, cells)) continue;
        seed = (seed * 1664525 + 1013904223) >>> 0;
        if ((seed + x * 13 + y * 17) % 5 < 2) {
          ctx.fillStyle = "#101114";
          ctx.fillRect(x * cell + 2, y * cell + 2, cell - 3, cell - 3);
        }
      }
    }
  }

  function drawFinder(ctx, x, y, cell) {
    ctx.fillStyle = "#101114";
    ctx.fillRect(x * cell, y * cell, cell * 7, cell * 7);
    ctx.fillStyle = "#fff";
    ctx.fillRect((x + 1) * cell, (y + 1) * cell, cell * 5, cell * 5);
    ctx.fillStyle = "#101114";
    ctx.fillRect((x + 2) * cell, (y + 2) * cell, cell * 3, cell * 3);
  }

  function isFinderArea(x, y, cells) {
    return (x < 9 && y < 9) || (x > cells - 10 && y < 9) || (x < 9 && y > cells - 10);
  }

  function initGoogleIdentity() {
    if (!config.GOOGLE_CLIENT_ID || !window.google?.accounts?.id) return false;
    window.google.accounts.id.initialize({
      client_id: config.GOOGLE_CLIENT_ID,
      callback: (response) => {
        writeSession({ name: "Google User", email: "google-user@freshpay.local", tokenPreview: response.credential.slice(0, 10) });
        showToast("Вход через Google выполнен");
        accountModal.close();
      }
    });
    window.google.accounts.id.renderButton($("#googleButton"), { theme: "outline", size: "large", shape: "pill", text: "signin_with" });
    googleStatus.textContent = "Google Identity загружен. Используется официальный Sign in with Google button.";
    return true;
  }

  function loadGoogleIdentityIfConfigured() {
    if (!config.GOOGLE_CLIENT_ID) {
      $("#googleButton").innerHTML = `
        <div class="google-empty google-hard-state">
          <strong>Google вход не настроен</strong>
          <span>Добавьте GOOGLE_CLIENT_ID в config.js, и здесь появится официальный Google button.</span>
        </div>
      `;
      googleStatus.textContent = "Нужен публичный Google OAuth Client ID. Без него настоящий Google Auth невозможен в браузере.";
      return;
    }
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => initGoogleIdentity();
    script.onerror = () => {
      googleStatus.textContent = "Не удалось загрузить Google Identity SDK. Проверьте сеть и client id.";
    };
    document.head.appendChild(script);
  }

  function loadGoogleMapsIfConfigured() {
    if (!config.GOOGLE_MAPS_API_KEY) return;
    window.initFreshPayMap = () => {
      const map = new google.maps.Map($("#mapCanvas"), {
        center: { lat: 54.7351, lng: 55.9587 },
        zoom: 12,
        mapTypeControl: false,
        fullscreenControl: false,
        streetViewControl: false,
        styles: [
          { featureType: "poi.business", stylers: [{ visibility: "on" }] },
          { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
          { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#707782" }] },
          { featureType: "water", stylers: [{ color: "#dbeafe" }] },
          { featureType: "landscape", stylers: [{ color: "#f2f4f2" }] }
        ]
      });
      stores.forEach((store) => {
        const marker = new google.maps.Marker({
          map,
          position: { lat: store.lat, lng: store.lng },
          title: store.name,
          label: { text: store.eta.split("-")[0], color: "#ffffff", fontWeight: "800" }
        });
        marker.addListener("click", () => {
          state.activeStoreId = store.id;
          renderStores();
          showToast(`${store.name}: ${store.eta}`);
        });
      });
      new google.maps.Polyline({
        map,
        path: stores.map((store) => ({ lat: store.lat, lng: store.lng })),
        geodesic: true,
        strokeColor: "#2463eb",
        strokeOpacity: 0.8,
        strokeWeight: 5
      });
    };
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(config.GOOGLE_MAPS_API_KEY)}&callback=initFreshPayMap`;
    script.async = true;
    document.head.appendChild(script);
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const category = event.target.closest("[data-category]");
      const add = event.target.closest("[data-add]");
      const inc = event.target.closest("[data-inc]");
      const dec = event.target.closest("[data-dec]");
      const store = event.target.closest("[data-store], [data-store-id]");
      const prompt = event.target.closest("[data-prompt]");

      if (category) {
        state.category = category.dataset.category;
        renderCategories();
        renderProducts();
      }
      if (add) addToCart(add.dataset.add);
      if (inc) changeQty(inc.dataset.inc, 1);
      if (dec) changeQty(dec.dataset.dec, -1);
      if (store) {
        state.activeStoreId = store.dataset.store || store.dataset.storeId;
        renderStores();
      }
      if (prompt) sendAiMessage(prompt.dataset.prompt);
    });

    $("#searchInput").addEventListener("input", (event) => {
      state.query = event.target.value;
      renderProducts();
    });
    $("#resetFilters").addEventListener("click", () => {
      state.category = "hits";
      state.query = "";
      $("#searchInput").value = "";
      renderCategories();
      renderProducts();
    });
    $("#openDeposit").addEventListener("click", () => {
      generateQR();
      depositModal.showModal();
    });
    $("#refreshQr").addEventListener("click", generateQR);
    $("#depositAmount").addEventListener("input", generateQR);
    $("#openAiMini").addEventListener("click", openAi);
    $("#closeAi").addEventListener("click", closeAi);
    scrim.addEventListener("click", closeAi);
    $("#sendChat").addEventListener("click", () => sendAiMessage());
    chatInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") sendAiMessage();
    });
    $("#checkoutButton").addEventListener("click", () => showToast(state.cart.size ? "Заказ создан в demo режиме" : "Добавьте товары в корзину"));
    $("#accountButton").addEventListener("click", () => accountModal.showModal());
    $("#openAccountPanel").addEventListener("click", () => accountModal.showModal());
    $("#demoLogin").addEventListener("click", () => {
      writeSession({ name: "Demo Google", email: "demo@freshpay.local" });
      showToast("Demo Google вход активирован");
      accountModal.close();
    });
    $("#logoutButton").addEventListener("click", () => {
      localStorage.removeItem("freshpay_user");
      state.user = null;
      renderAccount();
      showToast("Вы вышли из аккаунта");
      accountModal.close();
    });
    $("#locateButton").addEventListener("click", () => showToast("Карта обновлена по адресу: " + $("#addressInput").value));
    $("#heroCatalogButton")?.addEventListener("click", () => {
      document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  async function init() {
    await loadRemoteCatalog();
    renderAccount();
    renderCategories();
    renderProducts();
    renderStores();
    renderCart();
    generateQR();
    bindEvents();
    loadGoogleIdentityIfConfigured();
    loadGoogleMapsIfConfigured();
  }

  init();
})();
