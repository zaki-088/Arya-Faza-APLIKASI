document.addEventListener('DOMContentLoaded', () => {
    let products = JSON.parse(localStorage.getItem('products')) || [
        { id: 1, name: 'iPhone 15', price: 15000000, image: 'https://store.storeimages.cdn-apple.com/8756/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-naturaltitanium?wid=5120&hei=2880&fmt=p-jpg&qlt=80&.v=1692845702708' },
        { id: 2, name: 'Samsung Galaxy S24 Ultra', price: 15000000, image: 'https://images.samsung.com/is/image/samsung/p6pim/hk_en/2401/gallery/hk-en-galaxy-s24-s928-489657-sm-s9280zogtgy-539359253?$330_330_JPG$' },
        { id: 3, name: 'Google Pixel 8', price: 11000000, image: 'https://api.bstore.co.id/storage/products/1736237543_google-pixel-8-pro-12-128gb-software-support_1.png' },
        { id: 4, name: 'Xiaomi 14', price: 9000000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwWdiNK_VXclNDq0FWJWRLc6lbk0g_BjMvaQ&s' },
        { id: 5, name: 'iPhone 16', price: 17000000, image: 'https://assets.telkomsel.com/public/2025-01/iphone-16.png?VersionId=sXgco6Ke9KuZZjEpCoeJEq.9iISk2k5x' },
        { id: 6, name: 'Samsung Galaxy S25 Ultra', price: 20000000, image: 'https://images.samsung.com/id/smartphones/galaxy-s25-ultra/buy/product_color_silverBlue_PC.png' },
        { id: 7, name: 'Google Pixel 10', price: 19000000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqoe2WqGesNGUnDki23vknB0Df-s4KIIY8ig&s' },
        { id: 8, name: 'Xiaomi 15', price: 15000000, image: 'https://wondamobile.com/cdn/shop/files/Xiaomi15All.png?v=1732677531' },
        { id: 9, name: 'Infinix Gt 30 Pro', price: 30000000, image: 'https://global.pro.infinixmobility.com/media/wysiwyg/X6873_GT30Pro_Base_4_1.webp'},
        { id: 10, name: 'Iphone 17', price: 18000000, image: 'https://portalnews.stekom.ac.id/media/27493/iphone-17-resmi-dirilis-dengan-desain-tipis-dan-fitur-revolusioner.jpg'},
        { id: 11, name: 'Iphone 13 Pro Max', price: 7000000, image: 'https://static.pasarwarga.com/imagescrop/product/550/product_temp_ebcc45f30b99e552e58bdd1deb86ab8e.jpeg'},
        { id: 12, name: 'Oppo Find X8 Pro', price: 20000000, image: 'https://www.oppo.com/content/dam/oppo_store/my/navigation/smartphones/find-x8-pro.webp'}
    ];

    function saveProducts() {
        localStorage.setItem('products', JSON.stringify(products));
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.length === 0) {
        users.push({ username: 'admin', password: 'admin', role: 'admin' });
        localStorage.setItem('users', JSON.stringify(users));
    }

    const loginContainer = document.getElementById('login-container');
    const shopContainer = document.getElementById('shop-container');
    const adminContainer = document.getElementById('admin-container');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const userStatus = document.getElementById('user-status');
    const productList = document.getElementById('product-list');
    const searchBar = document.getElementById('search-bar');
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    const cartModal = document.getElementById('cart-modal');
    const checkoutPage = document.getElementById('checkout-page');
    const adminProductList = document.getElementById('admin-product-list');
    const addProductForm = document.getElementById('add-product-form');
    const showRegisterBtn = document.getElementById('show-register');
    const showLoginBtn = document.getElementById('show-login');

    let cart = [];

    function handleRegister(event) {
        event.preventDefault();
        const username = event.target['register-username'].value;
        const password = event.target['register-password'].value;
        const userExists = users.find(user => user.username === username);
        if (userExists) {
            alert('Username sudah digunakan!');
            return;
        }
        const newUser = { username, password, role: 'customer' };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        alert('Pendaftaran berhasil! Silakan login.');
        registerForm.reset();
        showLoginForm();
    }

    function handleLogin(event) {
        event.preventDefault();
        const username = event.target['login-username'].value;
        const password = event.target['login-password'].value;
        const foundUser = users.find(user => user.username === username && user.password === password);
        if (foundUser) {
            sessionStorage.setItem('loggedInUser', JSON.stringify({ username: foundUser.username, role: foundUser.role }));
            checkLoginStatus();
        } else {
            alert('Username atau password salah!');
        }
    }

    function handleLogout() {
        sessionStorage.removeItem('loggedInUser');
        cart = [];
        updateCart();
        checkLoginStatus();
    }

    function showLoginForm() {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    }

    function showRegisterForm() {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    }

    function checkLoginStatus() {
        const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
        if (loggedInUser) {
            if (loggedInUser.role === 'admin') {
                showAdminDashboard(loggedInUser.username);
            } else {
                showShop(loggedInUser.username);
            }
        } else {
            showLoginPage();
        }
    }

    function showLoginPage() {
        loginContainer.style.display = 'flex';
        shopContainer.style.display = 'none';
        adminContainer.style.display = 'none';
        showLoginForm();
    }

    function showShop(username) {
        loginContainer.style.display = 'none';
        adminContainer.style.display = 'none';
        shopContainer.style.display = 'block';
        userStatus.innerHTML = `Selamat datang, ${username}! <button id="logout-btn">Logout</button>`;
        document.getElementById('logout-btn').addEventListener('click', handleLogout);
        renderProducts();
    }

    function showAdminDashboard(username) {
        loginContainer.style.display = 'none';
        shopContainer.style.display = 'none';
        adminContainer.style.display = 'block';
        document.getElementById('admin-user-status').innerHTML = `Login sebagai Admin: ${username} <button id="admin-logout-btn">Logout</button>`;
        document.getElementById('admin-logout-btn').addEventListener('click', handleLogout);
        renderAdminProducts();
    }

    function renderAdminProducts() {
        adminProductList.innerHTML = '';
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'admin-product-item';
            productDiv.innerHTML = `
                <span>${product.name} (Rp${product.price.toLocaleString()})</span>
                <div class="admin-product-actions">
                    <button onclick="editProduct(${product.id})">Edit</button>
                    <button onclick="deleteProduct(${product.id})">Hapus</button>
                </div>`;
            adminProductList.appendChild(productDiv);
        });
    }

    function handleAddProduct(e) {
        e.preventDefault();
        const name = e.target['product-name'].value;
        const price = parseInt(e.target['product-price'].value);
        const image = e.target['product-image'].value;
        if (name && price && image) {
            const newProduct = { id: Date.now(), name, price, image };
            products.push(newProduct);
            saveProducts();
            renderAdminProducts();
            addProductForm.reset();
        } else {
            alert('Semua field harus diisi!');
        }
    }

    window.editProduct = function(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        const newName = prompt('Masukkan nama baru:', product.name);
        const newPrice = prompt('Masukkan harga baru:', product.price);
        if (newName && newPrice) {
            product.name = newName;
            product.price = parseInt(newPrice);
            saveProducts();
            renderAdminProducts();
        }
    };

    window.deleteProduct = function(productId) {
        if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
            products = products.filter(p => p.id !== productId);
            saveProducts();
            renderAdminProducts();
        }
    };

    function renderProducts(filteredProducts) {
        productList.innerHTML = '';
        const productsToRender = filteredProducts || products;
        productsToRender.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';
            productDiv.innerHTML = `
                <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/250';">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>Rp${product.price.toLocaleString()}</p>
                    <button onclick="addToCart(${product.id})">Tambah ke Keranjang</button>
                </div>`;
            productList.appendChild(productDiv);
        });
    }

    window.addToCart = function(productId) {
        const product = products.find(p => p.id === productId);
        cart.push(product);
        updateCart();
    };

    function updateCart() {
        cartCount.textContent = cart.length;
        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach((item, index) => {
            const cartItemDiv = document.createElement('div');
            cartItemDiv.className = 'cart-item';
            cartItemDiv.innerHTML = `
                <span>${item.name} - Rp${item.price.toLocaleString()}</span>
                <button onclick="removeFromCart(${index})">Hapus</button>`;
            cartItems.appendChild(cartItemDiv);
            total += item.price;
        });
        totalPrice.textContent = total.toLocaleString();
    }

    window.removeFromCart = function(index) {
        cart.splice(index, 1);
        updateCart();
    };

    window.toggleCart = function() {
        cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block';
    };

    window.checkout = function() {
        cartModal.style.display = 'none';
        document.querySelector('main').style.display = 'none';
        checkoutPage.style.display = 'block';
    }

    document.getElementById('checkout-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Terima kasih atas pesanan Anda!');
        cart = [];
        updateCart();
        checkoutPage.style.display = 'none';
        document.querySelector('main').style.display = 'block';
    });

    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchTerm)
        );
        renderProducts(filteredProducts);
    });

    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);
    addProductForm.addEventListener('submit', handleAddProduct);
    showRegisterBtn.addEventListener('click', (e) => { e.preventDefault(); showRegisterForm(); });
    showLoginBtn.addEventListener('click', (e) => { e.preventDefault(); showLoginForm(); });

    checkLoginStatus();
});