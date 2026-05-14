// LocalStorage Database Initialization
const defaultUsers = [
  { user: "Janki", pass: "janki123", name: "Janki Bhatiya", isStudent: true },
  { user: "Diksha", pass: "diksha123", name: "Diksha Patil", isStudent: true },
  { user: "Tushar", pass: "tushar123", name: "Tushar Kiloriya", isStudent: false },
  { user: "Fahad", pass: "fahad123", name: "Fahad Khan", isStudent: true }
];

// Fetch users from LocalStorage, or set defaults if first visit
let USERS = JSON.parse(localStorage.getItem('campusUsers'));
if (!USERS) {
  USERS = defaultUsers;
  localStorage.setItem('campusUsers', JSON.stringify(USERS));
}

// Expanded Menu
const menuData = [
  { id: 1, name: "Premium Veg Thali", price: 120, health: 9, img: "https://imgs.search.brave.com/YOBfzxLHU_5382Y4RLpP6l5k0sZpw9h7c4EvnigYB2Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTE1/ODU5ODc1Ny9waG90/by9pbmRpYW4taGlu/ZHUtdmVnLXRoYWxp/LWZvb2QtcGxhdHRl/ci1zZWxlY3RpdmUt/Zm9jdXMuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPVNxXzF1/RkdGRnZKdGJKTmps/N3FZeGF4X3FJVkNS/MnNULUh4RmNhSjVt/V009" },
  { id: 2, name: "Avocado Toast", price: 180, health: 10, img: "https://imgs.search.brave.com/NHbkKg1YvJp-UvN9fi5clGtdORySYZvYM3Xf-uZYidw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZWF0aW5nd2VsbC5j/b20vdGhtYi9wMWtI/eF9WOEtxeTlPZ2sx/dmZhVzlPWk0yUEE9/LzE1MDB4MC9maWx0/ZXJzOm5vX3Vwc2Nh/bGUoKTptYXhfYnl0/ZXMoMTUwMDAwKTpz/dHJpcF9pY2MoKTpm/b3JtYXQod2VicCkv/RWF0aW5nV2VsbC1B/cHJpbC1Bdm9jYWRv/LVRvYXN0LUJlYXV0/eS1BbmdsZS0xeDEt/NWRiZGNiNDNjYzZh/NDNkNTg4YTYyMGZk/YjlhNDJiZjQuanBn" },
  { id: 3, name: "Chicken Bento", price: 210, health: 8, img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400" },
  { id: 4, name: "Peri Peri Burger", price: 140, health: 4, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: 5, name: "Greek Salad", price: 150, health: 10, img: "https://imgs.search.brave.com/y5YxEC4oDDqQGu610njnWFNaDPzmKXONJduhG9V2cTQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/YWJvYWsubml0cm9j/ZG4uY29tL1FKc0xu/V2ZzV0FpdXVrU0lN/b3d5VkVIdG90dlNR/Wm9SL2Fzc2V0cy9p/bWFnZXMvb3B0aW1p/emVkL3Jldi1jYTE4/ZTFkL3d3dy5zbGVu/ZGVya2l0Y2hlbi5j/b20vc2l0ZXMvZGVm/YXVsdC9maWxlcy9z/dHlsZXMvZmVhdHVy/ZWRfMTUwMC9wdWJs/aWMvcmVjaXBlX2lt/YWdlcy9rb3JlYW4t/YmVlZi1ib3dscy5q/cGc" },
  { id: 6, name: "Oats & Berries", price: 90, health: 9, img: "https://imgs.search.brave.com/SYK3EWde-TFH985gd3d-lh3vMdgDTtLRjiDo9kB8WUI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNjAv/MTc1Lzc0OC9zbWFs/bC9oZWFsdGh5LW9h/dHMtd2l0aC1iZXJy/aWVzLWFuZC1hbG1v/bmRzLWZyZWUtcGhv/dG8uanBlZw" },
  { id: 7, name: "Khichdi", price: 50, health: 9, img: "https://imgs.search.brave.com/VyyFBB7hmM11EyQE2l0H6oymuL8csyUiXeb_hVGRaQ0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTIw/NDgzOTcyNS9waG90/by9mYW1vdXMtaW5k/aWFuLWZvb2Qta2hp/Y2hkaS1pcy1yZWFk/eS10by1zZXJ2ZS5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/R293SHdXQW0xUUlz/ZEVWMWNCU285YmNP/NG55c3FIZzBkcjZh/WU9RcG5jaz0" }
];

let currentUser = null;
let cart = [];

// =======================
// AUTHENTICATION LOGIC
// =======================
const authBtn = document.getElementById('authBtn');
const authModal = document.getElementById('authModal');
const authError = document.getElementById('authError');
const closeAuth = document.getElementById('closeAuth');

const tabLogin = document.getElementById('tabLogin');
const tabRegister = document.getElementById('tabRegister');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

// Switch between Login and Register Tabs seamlessly
function switchTab(tab) {
  authError.textContent = ""; // Clear errors on switch
  if (tab === 'login') {
    loginForm.style.display = 'flex';
    registerForm.style.display = 'none';
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    registerForm.style.display = 'flex';
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
  }
}

tabLogin.onclick = () => switchTab('login');
tabRegister.onclick = () => switchTab('register');

// Open/Close Modal & Smooth Logout
authBtn.onclick = () => {
  if (currentUser) {
    currentUser = null;
    updateUI(); // Instantly clears user state
    alert("You have been logged out.");
  } else {
    authModal.style.display = 'grid';
    switchTab('login');
  }
};

closeAuth.onclick = closeAuthModal;

function closeAuthModal() {
  authModal.style.display = 'none';
  authError.textContent = "";
  // Clear all input fields for a clean state next time
  document.querySelectorAll('.auth-form input[type="text"], .auth-form input[type="password"]').forEach(i => i.value = '');
  document.getElementById('regIsStudent').checked = false;
}

// Handle Login
document.getElementById('loginSubmit').onclick = () => {
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value.trim();
  
  const found = USERS.find(user => user.user === u && user.pass === p);
  
  if (found) {
    currentUser = found;
    closeAuthModal();
    updateUI();
  } else {
    authError.textContent = "Invalid username or password.";
  }
};

// Handle Registration
document.getElementById('registerSubmit').onclick = () => {
  // SECURITY GUARD: Ensure logged-in users absolutely cannot register
  if (currentUser) {
    closeAuthModal();
    return alert("You are already logged in! Please logout to create a new account.");
  }

  const name = document.getElementById('regName').value.trim();
  const user = document.getElementById('regUser').value.trim();
  const pass = document.getElementById('regPass').value.trim();
  const isStudent = document.getElementById('regIsStudent').checked;
  
  if(!name || !user || !pass) {
    return authError.textContent = "Please fill out all fields.";
  }

  if(USERS.find(u => u.user.toLowerCase() === user.toLowerCase())) {
    return authError.textContent = "Username is already taken!";
  }

  const newUser = { user, pass, name, isStudent };
  USERS.push(newUser);
  localStorage.setItem('campusUsers', JSON.stringify(USERS));

  currentUser = newUser;
  closeAuthModal();
  updateUI();
};

function updateUI() {
  const greeting = document.getElementById('userGreeting');
  // Dynamic Greeting with Discount Badge
  if (currentUser) {
    greeting.innerHTML = `Hi, <b>${currentUser.name}</b>! ${currentUser.isStudent ? '<span class="discount-badge">10% Off applied</span>' : ''}`;
  } else {
    greeting.innerHTML = "";
  }
  
  authBtn.textContent = currentUser ? "Logout" : "Login";
  
  // Recalculate cart totals because discount eligibility might have changed
  updateCart(); 
}

// =======================
// MENU & CART LOGIC
// =======================
function renderMenu(items) {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = items.map(item => `
    <div class="card">
      <img src="${item.img}" class="card-img" alt="${item.name}">
      <div class="card-body">
        <div>
          <div class="flex-row" style="margin-bottom:0.5rem">
             <span class="badge">Health Score: ${item.health}</span>
             <span style="font-weight:800; font-size: 1.1rem;">₹${item.price}</span>
          </div>
          <h4 style="margin-bottom:1rem">${item.name}</h4>
        </div>
        <button class="btn-primary" onclick="addToCart(${item.id})">Add to Tray</button>
      </div>
    </div>
  `).join('');
}

function addToCart(id) {
  const item = menuData.find(m => m.id === id);
  cart.push(item);
  updateCart();
}

function updateCart() {
  document.getElementById('cartCount').textContent = cart.length;
  const list = document.getElementById('cartItems');
  
  let subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  let finalTotal = subtotal;
  let discountHtml = '';

  // Apply 10% discount logic
  if (currentUser && currentUser.isStudent && subtotal > 0) {
    const discountAmount = subtotal * 0.10;
    finalTotal = subtotal - discountAmount;
    discountHtml = `
      <div class="flex-row" style="color: var(--primary); font-weight: 700; margin-top: 1rem; padding-top: 0.5rem; border-top: 1px dashed var(--border);">
        <span>Student Discount (10%)</span>
        <span>-₹${discountAmount.toFixed(2)}</span>
      </div>`;
  }
  
  list.innerHTML = cart.map((item, index) => `
    <div class="flex-row" style="margin-bottom:1rem; border-bottom:1px solid #f1f5f9; padding-bottom:0.5rem">
      <span>${item.name}</span>
      <b>₹${item.price}</b>
    </div>
  `).join('') + discountHtml;

  // Render Display Total
  let totalDisplay = `₹${finalTotal.toFixed(2)}`;
  if (currentUser && currentUser.isStudent && subtotal > 0) {
      totalDisplay = `<span class="original-price">₹${subtotal.toFixed(2)}</span> ₹${finalTotal.toFixed(2)}`;
  }
  
  document.getElementById('cartTotal').innerHTML = totalDisplay;
}

// Payment Flow
document.getElementById('checkoutBtn').onclick = () => {
  if (!currentUser) {
    document.getElementById('cartSidebar').classList.remove('active');
    authModal.style.display = 'grid';
    switchTab('login');
    return alert("Please login to pay!");
  }
  if (cart.length === 0) return alert("Your tray is empty!");
  
  const totalDisplay = document.getElementById('cartTotal').innerText;
  const confirmPay = confirm(`Proceed to pay ${totalDisplay} via Campus Wallet?`);
  
  if (confirmPay) {
    alert("Payment Successful! Order ID #CE" + Math.floor(Math.random()*1000));
    cart = [];
    updateCart();
    document.getElementById('cartSidebar').classList.remove('active');
  }
};

// Toggle Cart Sidebar
document.getElementById('cartToggle').onclick = () => document.getElementById('cartSidebar').classList.add('active');
document.getElementById('closeCart').onclick = () => document.getElementById('cartSidebar').classList.remove('active');

// =======================
// FILTERS (Search + Health)
// =======================
const searchInput = document.getElementById('menuSearch');
const healthInput = document.getElementById('healthMeter');
const healthValDisplay = document.getElementById('healthVal');

function applyFilters() {
  const searchQuery = searchInput.value.toLowerCase().trim();
  const healthTarget = parseInt(healthInput.value, 10);
  
  healthValDisplay.textContent = healthTarget;

  const filteredMenu = menuData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery);
    const matchesHealth = item.health >= healthTarget;
    return matchesSearch && matchesHealth; // Must match BOTH criteria
  });

  renderMenu(filteredMenu);
}

// Attach event listeners to both inputs
searchInput.addEventListener('input', applyFilters);
healthInput.addEventListener('input', applyFilters);

// Init
renderMenu(menuData);
document.getElementById('aiMealName').textContent = menuData[Math.floor(Math.random()*menuData.length)].name;