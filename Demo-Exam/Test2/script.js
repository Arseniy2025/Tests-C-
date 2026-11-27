const usersDB = [
    { role: 'Администратор', name: 'Ворсин Петр Евгеньевич', login: '94d5ous@gmail.com', password: 'uzWC67' },
    { role: 'Администратор', name: 'Старикова Елена Павловна', login: 'uth4iz@mail.com', password: '2L6KZG' },
    { role: 'Администратор', name: 'Одинцов Серафим Артёмович', login: 'yzls62@outlook.com', password: 'JlFRCZ' },
    { role: 'Менеджер', name: 'Михайлюк Анна Вячеславовна', login: '1diph5e@tutanota.com', password: '8ntwUp' },
    { role: 'Менеджер', name: 'Ситдикова Елена Анатольевна', login: 'tjde7c@yahoo.com', password: 'YOyhfR' },
    { role: 'Менеджер', name: 'Никифорова Весения Николаевна', login: 'wpmrc3do@tutanota.com', password: 'RSbvHv' },
    { role: 'Авторизированный клиент', name: 'Степанов Михаил Артёмович', login: '5d4zbu@tutanota.com', password: 'rwVDh9' },
    { role: 'Авторизированный клиент', name: 'Ворсин Петр Евгеньевич', login: 'ptec8ym@yahoo.com', password: 'LdNyos' },
    { role: 'Авторизированный клиент', name: 'Старикова Елена Павловна', login: '1qz4kw@mail.com', password: 'gynQMT' },
    { role: 'Авторизированный клиент', name: 'Сазонов Руслан Германович', login: '4np6se@mail.com', password: 'AtnDjr' }
];

const pvzList = [
    "420151, г. Лесной, ул. Вишневая, 32", "125061, г. Лесной, ул. Подгорная, 8",
    "630370, г. Лесной, ул. Шоссейная, 24", "400562, г. Лесной, ул. Зеленая, 32",
    "614510, г. Лесной, ул. Маяковского, 47", "410542, г. Лесной, ул. Светлая, 46",
    "620839, г. Лесной, ул. Цветочная, 8", "443890, г. Лесной, ул. Коммунистическая, 1",
    "603379, г. Лесной, ул. Спортивная, 46", "603721, г. Лесной, ул. Гоголя, 41",
    "410172, г. Лесной, ул. Северная, 13", "614611, г. Лесной, ул. Молодежная, 50",
    "454311, г.Лесной, ул. Новая, 19", "660007, г.Лесной, ул. Октябрьская, 19",
    "603036, г. Лесной, ул. Садовая, 4", "394060, г.Лесной, ул. Фрунзе, 43",
    "410661, г. Лесной, ул. Школьная, 50", "625590, г. Лесной, ул. Коммунистическая, 20",
    "625683, г. Лесной, ул. 8 Марта", "450983, г.Лесной, ул. Комсомольская, 26",
    "394782, г. Лесной, ул. Чехова, 3", "603002, г. Лесной, ул. Дзержинского, 28",
    "450558, г. Лесной, ул. Набережная, 30", "344288, г. Лесной, ул. Чехова, 1",
    "614164, г.Лесной, ул. Степная, 30", "394242, г. Лесной, ул. Коммунистическая, 43",
    "660540, г. Лесной, ул. Солнечная, 25", "125837, г. Лесной, ул. Шоссейная, 40",
    "125703, г. Лесной, ул. Партизанская, 49", "625283, г. Лесной, ул. Победы, 46",
    "614753, г. Лесной, ул. Полевая, 35", "426030, г. Лесной, ул. Маяковского, 44",
    "450375, г. Лесной ул. Клубная, 44", "625560, г. Лесной, ул. Некрасова, 12",
    "630201, г. Лесной, ул. Комсомольская, 17", "190949, г. Лесной, ул. Мичурина, 26"
];

let productsDB = [
    { id: 'PMEZMH', name: 'Детский игровой набор машинок Щенячий патруль', price: 1414, stock: 50, discount: 22, desc: '9 героев + 9 инерфионных машинок', image: 'pictures/1.jpg' },
    { id: 'BPV4MM', name: 'Конструктор Гарри Поттер Сова Букля 630 деталей', price: 771, stock: 26, discount: 15, desc: 'Совместим с lego', image: 'pictures/2.jpg' },
    { id: 'JVL42J', name: 'Музыкальные инструменты для детей, ксилофон, барабаны', price: 2750, stock: 0, discount: 15, desc: 'Развивающие игрушки', image: 'pictures/3.jpg' },
    { id: 'F895RB', name: 'Машинка игрушка диско шар светящаяся музыкальная', price: 368, stock: 7, discount: 6, desc: 'Светящаяся музыкальная машина', image: 'pictures/4.jpg' },
    { id: '3XBOTN', name: 'Игровой набор Hot Wheels Action Loop Cyclone Challenge', price: 3426, stock: 21, discount: 10, desc: 'С машинкой и удобным хранением', image: 'pictures/5.jpg' },
    { id: '3L7RCZ', name: 'Игровой набор с деревянными машинками Стройплощадка', price: 7400, stock: 0, discount: 15, desc: 'Кран-Паркс, Junion', image: 'pictures/6.jpg' },
    { id: 'S72AM3', name: 'Синтезатор детский с микрофоном 61 клавиша', price: 1749, stock: 35, discount: 10, desc: 'Для юных музыкантов', image: 'pictures/7.jpg' },
    { id: '2G3280', name: 'Деревянный игровой набор JUNION Стройплощадка', price: 1624, stock: 20, discount: 9, desc: '18 предметов, подвижные элементы', image: 'pictures/8.jpg' },
    { id: 'MIO8YV', name: 'Музыкальная игрушка интерактивная Пульт', price: 305, stock: 31, discount: 9, desc: 'Детский прорезыватель для малышей', image: 'pictures/9.jpg' },
    { id: 'UER2QD', name: 'Большой набор опытов и экспериментов для детей 14 в 1', price: 2506, stock: 27, discount: 8, desc: '14 в 1', image: 'pictures/10.jpg' }
];

let ordersDB = [
    { num: 1, items: 'PMEZMH, 2, BPV4MM, 2', date: '2025-02-27', delivery: '2025-04-20', pvz: pvzList[0], client: 'Степанов Михаил Артёмович', code: 901, status: 'Завершен' },
    { num: 2, items: 'JVL42J, 1, F895RB, 1', date: '2024-09-28', delivery: '2025-04-21', pvz: pvzList[10], client: 'Ворсин Петр Евгеньевич', code: 902, status: 'Завершен' },
    { num: 3, items: '3XBOTN, 10, 3L7RCZ, 10', date: '2025-03-21', delivery: '2025-04-22', pvz: pvzList[1], client: 'Старикова Елена Павловна', code: 903, status: 'Завершен' },
    { num: 4, items: 'S72AM3, 5, 2G3280, 4', date: '2025-02-20', delivery: '2025-04-23', pvz: pvzList[10], client: 'Сазонов Руслан Германович', code: 904, status: 'Завершен' },
    { num: 5, items: 'MIO8YV, 2, UER2QD, 2', date: '2025-03-17', delivery: '2025-04-24', pvz: pvzList[1], client: 'Степанов Михаил Артёмович', code: 905, status: 'Завершен' },
    { num: 6, items: 'PMEZMH, 2, BPV4MM, 2', date: '2025-03-01', delivery: '2025-04-25', pvz: pvzList[14], client: 'Ворсин Петр Евгеньевич', code: 906, status: 'Завершен' },
    { num: 7, items: 'JVL42J, 1, F895RB, 1', date: '30.02.2025', delivery: '2025-04-26', pvz: pvzList[2], client: 'Старикова Елена Павловна', code: 907, status: 'Завершен' },
    { num: 8, items: '3XBOTN, 10, 3L7RCZ, 10', date: '2025-03-31', delivery: '2025-04-27', pvz: pvzList[18], client: 'Сазонов Руслан Германович', code: 908, status: 'Новый' },
    { num: 9, items: 'S72AM3, 5, 2G3280, 4', date: '2025-04-02', delivery: '2025-04-28', pvz: pvzList[4], client: 'Старикова Елена Павловна', code: 909, status: 'Новый' },
    { num: 10, items: 'MIO8YV, 2, UER2QD, 2', date: '2025-04-03', delivery: '2025-04-29', pvz: pvzList[18], client: 'Сазонов Руслан Германович', code: 910, status: 'Новый' }
];

let currentUser = null;


const loginScreen = document.getElementById('login-screen');
const catalogScreen = document.getElementById('catalog-screen');
const ordersScreen = document.getElementById('orders-screen');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const productsGrid = document.getElementById('products-grid');
const filtersPanel = document.getElementById('filters-panel');
const userRoleDisplay = document.getElementById('user-role-display');
const ordersTableBody = document.querySelector('#orders-table tbody');


document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
});

function setupEventListeners() {

    loginForm.addEventListener('submit', handleLogin);
    document.getElementById('guest-btn').addEventListener('click', () => loginAs('Гость'));


    document.getElementById('logout-btn').addEventListener('click', logout);
    document.getElementById('logout-btn-orders').addEventListener('click', logout);
    

    document.getElementById('back-to-catalog').addEventListener('click', () => switchScreen('catalog'));


    document.getElementById('search-input').addEventListener('input', renderProducts);
    document.getElementById('sort-select').addEventListener('change', renderProducts);
    

    document.querySelector('.close-btn').addEventListener('click', () => document.getElementById('modal').classList.add('hidden'));
    document.getElementById('product-form').addEventListener('submit', handleProductSubmit);
}

function handleLogin(e) {
    e.preventDefault();
    const login = document.getElementById('login').value;
    const pass = document.getElementById('password').value;

    const user = usersDB.find(u => u.login === login && u.password === pass);
    if (user) {
        loginAs(user.role, user.name);
        loginError.textContent = '';
    } else {
        loginError.textContent = 'Неверный логин или пароль';
    }
}

function loginAs(role, name = '') {
    currentUser = { role, name };
    userRoleDisplay.textContent = `${role} ${name ? '(' + name + ')' : ''}`;
    

    filtersPanel.classList.add('hidden');
    const ordersNavBtn = document.createElement('button'); // Кнопка заказов
    
    if (role === 'Гость' || role === 'Авторизированный клиент') {

        filtersPanel.classList.add('hidden');
        document.getElementById('search-input').value = '';
        document.getElementById('sort-select').value = 'none';
    } 
    else if (role === 'Менеджер' || role === 'Администратор') {
        filtersPanel.classList.remove('hidden');
        

        if (!document.getElementById('nav-orders-btn')) {
            const navBtn = document.createElement('button');
            navBtn.id = 'nav-orders-btn';
            navBtn.className = 'btn-primary';
            navBtn.textContent = 'Заказы';
            navBtn.onclick = () => switchScreen('orders');
            document.querySelector('.header-right').insertBefore(navBtn, document.getElementById('logout-btn'));
        }
    }

    switchScreen('catalog');
    renderProducts();
    
    if (role === 'Менеджер' || role === 'Администратор') {
        renderOrders();
    }
}

function logout() {
    currentUser = null;
    document.getElementById('login').value = '';
    document.getElementById('password').value = '';
    const navBtn = document.getElementById('nav-orders-btn');
    if (navBtn) navBtn.remove();
    switchScreen('login');
}

function switchScreen(screenName) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    if (screenName === 'login') loginScreen.classList.add('active');
    if (screenName === 'catalog') catalogScreen.classList.add('active');
    if (screenName === 'orders') ordersScreen.classList.add('active');
}


function renderProducts() {
    let filteredProducts = [...productsDB];

    if (currentUser && (currentUser.role === 'Менеджер' || currentUser.role === 'Администратор')) {
        const searchTerm = document.getElementById('search-input').value.toLowerCase();
        const sortValue = document.getElementById('sort-select').value;

        if (searchTerm) {
            filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(searchTerm));
        }

        if (sortValue === 'price-asc') filteredProducts.sort((a, b) => a.price - b.price);
        if (sortValue === 'price-desc') filteredProducts.sort((a, b) => b.price - a.price);
        if (sortValue === 'stock-asc') filteredProducts.sort((a, b) => a.stock - b.stock);
    }

    productsGrid.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        if (product.discount > 17) {
            card.classList.add('high-discount');
        }

        const finalPrice = product.price - (product.price * product.discount / 100);
        

        let adminActions = '';
        if (currentUser && currentUser.role === 'Администратор') {
            adminActions = `
                <div class="product-actions">
                    <button class="btn-secondary" onclick="editProduct('${product.id}')">Ред.</button>
                    <button class="btn-secondary" style="color:red; border-color:red;" onclick="deleteProduct('${product.id}')">Удал.</button>
                </div>
            `;
        }

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/200?text=Нет+фото'">
            <div class="product-title">${product.name}</div>
            <div style="font-size: 12px; color: #666; margin-bottom: 10px;">Артикул: ${product.id} | Остаток: ${product.stock} шт.</div>
            <div class="product-price-row">
                ${product.discount > 0 ? `<span class="old-price">${product.price} ₽</span>` : ''}
                <span class="final-price">${Math.round(finalPrice)} ₽</span>
                ${product.discount > 0 ? `<span class="discount-badge">-${product.discount}%</span>` : ''}
            </div>
            ${adminActions}
        `;
        productsGrid.appendChild(card);
    });


    if (currentUser && currentUser.role === 'Администратор') {
        const addBtn = document.createElement('button');
        addBtn.className = 'btn-primary';
        addBtn.textContent = '+ Добавить товар';
        addBtn.style.margin = '20px 30px';
        addBtn.onclick = () => openModal();

        const existingBtn = document.getElementById('add-product-btn');
        if(existingBtn) existingBtn.remove();
        
        addBtn.id = 'add-product-btn';
        productsGrid.parentNode.insertBefore(addBtn, productsGrid);
    }
}


function renderOrders() {
    ordersTableBody.innerHTML = '';
    ordersDB.forEach(order => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${order.num}</td>
            <td>${order.items}</td>
            <td>${order.date}</td>
            <td>${order.pvz}</td>
            <td>${order.client}</td>
            <td>${order.code}</td>
            <td>${order.status}</td>
        `;
        ordersTableBody.appendChild(tr);
    });
}

// МОДАЛЬНОЕ ОКНО (CRUD)
function openModal(productId = null) {
    const modal = document.getElementById('modal');
    const form = document.getElementById('product-form');
    form.reset();
    
    if (productId) {
        document.getElementById('modal-title').textContent = 'Редактировать товар';
        const product = productsDB.find(p => p.id === productId);
        document.getElementById('product-id').value = product.id;
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-stock').value = product.stock;
        document.getElementById('product-discount').value = product.discount;
        document.getElementById('product-desc').value = product.desc;
    } else {
        document.getElementById('modal-title').textContent = 'Добавить товар';
        document.getElementById('product-id').value = '';
    }
    modal.classList.remove('hidden');
}

function editProduct(id) {
    openModal(id);
}

function deleteProduct(id) {
    if (confirm('Вы уверены, что хотите удалить товар?')) {
        productsDB = productsDB.filter(p => p.id !== id);
        renderProducts();
    }
}

function handleProductSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('product-id').value;
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const stock = parseInt(document.getElementById('product-stock').value);
    const discount = parseInt(document.getElementById('product-discount').value);
    const desc = document.getElementById('product-desc').value;

    if (id) {

        const index = productsDB.findIndex(p => p.id === id);
        if (index !== -1) {
            productsDB[index] = { ...productsDB[index], name, price, stock, discount, desc };
        }
    } else {

        const newId = Math.random().toString(36).substring(2, 8).toUpperCase();
        productsDB.push({ 
            id: newId, 
            name, 
            price, 
            stock, 
            discount, 
            desc, 
            image: 'https://via.placeholder.com/200?text=New+Toy' 
        });
    }

    document.getElementById('modal').classList.add('hidden');
    renderProducts();
}