// ========== PRODUCT DATA ==========
const products = [
    { id: 1, name: "Premium Notebook", price: 45.00, category: "shop", image: "https://via.placeholder.com/300x200?text=Notebook" },
    { id: 2, name: "Gel Pen Set", price: 35.00, category: "shop", image: "https://via.placeholder.com/300x200?text=Pens" },
    { id: 3, name: "Art Markers", price: 85.00, category: "shop", image: "https://via.placeholder.com/300x200?text=Markers" },
    { id: 4, name: "Sticky Notes Pack", price: 25.00, category: "shop", image: "https://via.placeholder.com/300x200?text=Sticky+Notes" },
    { id: 5, name: "Drawing Sketchbook", price: 55.00, category: "shop", image: "https://via.placeholder.com/300x200?text=Sketchbook" },
    { id: 6, name: "Highlighter Set", price: 40.00, category: "shop", image: "https://via.placeholder.com/300x200?text=Highlighters" }
];

// ========== PRINTER RENTAL ITEMS ==========
const ecdItems = [
    { 
        id: 1, 
        name: "Basic Inkjet Printer", 
        price: 250.00, 
        description: "Perfect for everyday printing needs. Ideal for worksheets, notices, and basic documents.", 
        image: "https://placehold.co/300x200/3498db/white?text=Inkjet+Printer",
        features: ["Fast printing", "High quality", "Easy setup", "USB connectivity"]
    },
    { 
        id: 2, 
        name: "Multifunctional Printer", 
        price: 450.00, 
        description: "All-in-one solution: Print, Scan, Copy, and Fax. Perfect for busy ECD centres.", 
        image: "https://placehold.co/300x200/2ecc71/white?text=MFP+Printer",
        features: ["Print", "Scan", "Copy", "Fax", "Wireless", "Mobile printing"]
    }
];

// ========== ENHANCED PRODUCT DATA WITH CATEGORIES ==========
const allProducts = [
    // Writing Category
    { id: 1, name: "Premium Gel Pens", price: 45.00, category: "writing", image: "https://via.placeholder.com/300x200?text=Gel+Pens", tags: ["pens", "writing"] },
    { id: 2, name: "HB Pencil Set (12pk)", price: 35.00, category: "writing", image: "https://via.placeholder.com/300x200?text=Pencils", tags: ["pencils"] },
    { id: 3, name: "Coloured Markers (24pk)", price: 85.00, category: "writing", image: "https://via.placeholder.com/300x200?text=Markers", tags: ["markers"] },
    { id: 4, name: "Metal Ruler Set", price: 25.00, category: "writing", image: "https://via.placeholder.com/300x200?text=Rulers", tags: ["rulers"] },
    { id: 5, name: "Magic Erasers (6pk)", price: 20.00, category: "writing", image: "https://via.placeholder.com/300x200?text=Erasers", tags: ["erasers"] },
    { id: 6, name: "Wax Crayons (24 colours)", price: 40.00, category: "writing", image: "https://via.placeholder.com/300x200?text=Crayons", tags: ["crayons"] },
    
    // Art Category
    { id: 7, name: "Finger Paint Set (6 colours)", price: 95.00, category: "art", image: "https://via.placeholder.com/300x200?text=Finger+Paint", tags: ["finger paints"] },
    { id: 8, name: "Watercolour Paint Set", price: 75.00, category: "art", image: "https://via.placeholder.com/300x200?text=Watercolours", tags: ["watercolours"] },
    { id: 9, name: "Modelling Clay Kit", price: 65.00, category: "art", image: "https://via.placeholder.com/300x200?text=Clay", tags: ["clay"] },
    { id: 10, name: "Collage Art Pack", price: 55.00, category: "art", image: "https://via.placeholder.com/300x200?text=Collage", tags: ["collage"] },
    
    // Educational Category
    { id: 11, name: "Number Puzzle Board", price: 120.00, category: "educational", image: "https://via.placeholder.com/300x200?text=Number+Puzzle", tags: ["puzzles"] },
    { id: 12, name: "Alphabet Flash Cards", price: 85.00, category: "educational", image: "https://via.placeholder.com/300x200?text=Flash+Cards", tags: ["flash cards"] },
    { id: 13, name: "Math Learning Kit", price: 150.00, category: "educational", image: "https://via.placeholder.com/300x200?text=Learning+Kit", tags: ["learning kits"] },
    
    // Classroom Category
    { id: 14, name: "A4 Paper Pack (500 sheets)", price: 85.00, category: "classroom", image: "https://via.placeholder.com/300x200?text=Paper", tags: ["bulk paper"] },
    { id: 15, name: "Glue Sticks (12pk)", price: 60.00, category: "classroom", image: "https://via.placeholder.com/300x200?text=Glue", tags: ["glue sticks"] },
    { id: 16, name: "Safety Scissors (10pk)", price: 95.00, category: "classroom", image: "https://via.placeholder.com/300x200?text=Scissors", tags: ["scissors"] },
    { id: 17, name: "Chart Paper Assorted", price: 45.00, category: "classroom", image: "https://via.placeholder.com/300x200?text=Chart+Paper", tags: ["chart papers"] }
];

// ========== CART FUNCTIONALITY ==========
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `<i class="fa-solid fa-check-circle"></i> ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function addToCart(productId, productType = 'shop') {
    const items = productType === 'shop' ? allProducts : ecdItems;
    const product = items.find(item => item.id === productId);
    
    if (product) {
        const existingItem = cart.find(item => item.id === productId && item.type === productType);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                type: productType,
                quantity: 1
            });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        showNotification(`${product.name} added to cart!`);
    }
}

// ========== ENHANCED CART MODAL WITH REMOVE FUNCTIONALITY ==========
function showCartSummary() {
    if (cart.length === 0) {
        showNotification('Your cart is empty! Start shopping now!');
        return;
    }
    
    // Create modal HTML
    const modalHtml = `
        <div id="cartModalOverlay" class="cart-modal-overlay">
            <div class="cart-modal">
                <div class="cart-modal-header">
                    <h2><i class="fa-solid fa-shopping-cart"></i> Your Cart</h2>
                    <button class="cart-modal-close" onclick="closeCartModal()">&times;</button>
                </div>
                <div class="cart-modal-body">
                    <div id="cartItemsContainer" class="cart-items-container"></div>
                    <div class="cart-summary">
                        <div class="cart-summary-row">
                            <span>Subtotal:</span>
                            <span id="cartSubtotal">R0.00</span>
                        </div>
                        <div class="cart-summary-row">
                            <span>Delivery Fee:</span>
                            <span>R50.00</span>
                        </div>
                        <div class="cart-summary-row cart-total">
                            <span>Total:</span>
                            <span id="cartTotal">R0.00</span>
                        </div>
                    </div>
                </div>
                <div class="cart-modal-footer">
                    <button class="cart-btn-secondary" onclick="closeCartModal()">
                        <i class="fa-solid fa-arrow-left"></i> Continue Shopping
                    </button>
                    <button class="cart-btn-primary" onclick="proceedToCheckoutFromCart()">
                        <i class="fa-solid fa-credit-card"></i> Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('cartModalOverlay');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHtml);
    
    // Display cart items
    displayCartItems();
    
    // Prevent body scrolling
    document.body.style.overflow = 'hidden';
}

function displayCartItems() {
    const container = document.getElementById('cartItemsContainer');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="cart-empty">Your cart is empty. Start shopping!</div>';
        return;
    }
    
    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item" data-index="${index}" data-id="${item.id}" data-type="${item.type}">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">R${item.price.toFixed(2)} each</div>
            </div>
            <div class="cart-item-controls">
                <button class="cart-qty-btn" onclick="updateCartQuantity(${item.id}, '${item.type}', 'decrease')">
                    <i class="fa-solid fa-minus"></i>
                </button>
                <span class="cart-item-quantity">${item.quantity}</span>
                <button class="cart-qty-btn" onclick="updateCartQuantity(${item.id}, '${item.type}', 'increase')">
                    <i class="fa-solid fa-plus"></i>
                </button>
                <button class="cart-remove-btn" onclick="removeCartItem(${item.id}, '${item.type}')">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
            <div class="cart-item-total">
                R${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    `).join('');
    
    // Update totals
    updateCartTotals();
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 50;
    const total = subtotal + deliveryFee;
    
    const subtotalElement = document.getElementById('cartSubtotal');
    const totalElement = document.getElementById('cartTotal');
    
    if (subtotalElement) subtotalElement.textContent = `R${subtotal.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `R${total.toFixed(2)}`;
}

function updateCartQuantity(productId, productType, action) {
    const itemIndex = cart.findIndex(item => item.id === productId && item.type === productType);
    
    if (itemIndex !== -1) {
        if (action === 'increase') {
            cart[itemIndex].quantity += 1;
        } else if (action === 'decrease') {
            if (cart[itemIndex].quantity > 1) {
                cart[itemIndex].quantity -= 1;
            } else {
                // If quantity would become 0, remove the item
                removeCartItem(productId, productType);
                return;
            }
        }
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        
        // Refresh the cart display
        displayCartItems();
        
        showNotification('Cart updated!');
    }
}

function removeCartItem(productId, productType) {
    const itemIndex = cart.findIndex(item => item.id === productId && item.type === productType);
    
    if (itemIndex !== -1) {
        const itemName = cart[itemIndex].name;
        cart.splice(itemIndex, 1);
        
        // Save to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        
        // Refresh the cart display
        displayCartItems();
        
        showNotification(`${itemName} removed from cart!`);
        
        // If cart is empty, close modal after 1.5 seconds
        if (cart.length === 0) {
            setTimeout(() => {
                closeCartModal();
            }, 1500);
        }
    }
}

function closeCartModal() {
    const modal = document.getElementById('cartModalOverlay');
    if (modal) {
        modal.remove();
    }
    document.body.style.overflow = '';
}

function proceedToCheckoutFromCart() {
    closeCartModal();
    
    if (!currentUser) {
        alert('Please login to proceed with checkout');
        window.location.href = 'profile.html';
    } else if (cart.length > 0) {
        window.location.href = 'checkout.html';
    } else {
        alert('Your cart is empty. Add items before checking out.');
    }
}

// ========== USER AUTHENTICATION SYSTEM ==========
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let users = JSON.parse(localStorage.getItem('users')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];

// Toggle between Customer and ECD fields
function toggleUserTypeFields() {
    const userType = document.getElementById('userType');
    if (!userType) return;
    
    const customerFields = document.getElementById('customerFields');
    const ecdFields = document.getElementById('ecdfields');
    
    if (userType.value === 'customer') {
        customerFields.style.display = 'block';
        ecdFields.style.display = 'none';
        if (document.getElementById('fullName')) document.getElementById('fullName').required = true;
        if (document.getElementById('phone')) document.getElementById('phone').required = true;
    } else if (userType.value === 'ecd') {
        customerFields.style.display = 'none';
        ecdFields.style.display = 'block';
        if (document.getElementById('centreName')) document.getElementById('centreName').required = true;
        if (document.getElementById('ownerName')) document.getElementById('ownerName').required = true;
        if (document.getElementById('ecdPhone')) document.getElementById('ecdPhone').required = true;
        if (document.getElementById('province')) document.getElementById('province').required = true;
    } else {
        customerFields.style.display = 'block';
        ecdFields.style.display = 'none';
    }
}

// User Registration
function registerUser(event) {
    event.preventDefault();
    
    const userType = document.getElementById('userType').value;
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const termsAgree = document.getElementById('termsAgree').checked;
    
    if (!userType) {
        alert('Please select an account type (Customer or ECD Centre)');
        return;
    }
    
    if (!email || !password) {
        alert('Please fill in all required fields');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (!termsAgree) {
        alert('Please agree to the Terms and Conditions');
        return;
    }
    
    if (users.some(user => user.email === email)) {
        alert('This email is already registered. Please login.');
        return;
    }
    
    let newUser = {};
    
    if (userType === 'customer') {
        const fullName = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        
        if (!fullName || !phone) {
            alert('Please fill in your full name and phone number');
            return;
        }
        
        newUser = {
            id: Date.now(),
            userType: 'customer',
            fullName: fullName,
            email: email,
            phone: phone,
            password: btoa(password),
            registeredDate: new Date().toISOString()
        };
    } else if (userType === 'ecd') {
        const centreName = document.getElementById('centreName').value.trim();
        const ownerName = document.getElementById('ownerName').value.trim();
        const ecdPhone = document.getElementById('ecdPhone').value.trim();
        const province = document.getElementById('province').value;
        const dsdNumber = document.getElementById('dsdNumber').value.trim();
        
        if (!centreName || !ownerName || !ecdPhone || !province) {
            alert('Please fill in all ECD centre details');
            return;
        }
        
        newUser = {
            id: Date.now(),
            userType: 'ecd',
            centreName: centreName,
            ownerName: ownerName,
            email: email,
            phone: ecdPhone,
            province: province,
            dsdNumber: dsdNumber || 'Not provided',
            password: btoa(password),
            registeredDate: new Date().toISOString()
        };
    }
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = {
        id: newUser.id,
        userType: newUser.userType,
        name: newUser.userType === 'customer' ? newUser.fullName : newUser.centreName,
        email: newUser.email
    };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    alert(`Registration successful! Welcome ${currentUser.name}!`);
    updateUserInterface();
}

// User Login
function loginUser(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.email === email);
    
    if (!user) {
        alert('No account found with this email. Please register first.');
        return;
    }
    
    if (btoa(password) !== user.password) {
        alert('Incorrect password. Please try again.');
        return;
    }
    
    currentUser = {
        id: user.id,
        userType: user.userType,
        name: user.userType === 'customer' ? user.fullName : user.centreName,
        email: user.email
    };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    alert(`Welcome back, ${currentUser.name}!`);
    updateUserInterface();
}

// User Logout
function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserInterface();
    alert('You have been logged out successfully.');
}

// Update UI based on login state
function updateUserInterface() {
    const authForms = document.getElementById('authForms');
    const userDashboard = document.getElementById('userDashboard');
    
    if (authForms && userDashboard) {
        if (currentUser) {
            authForms.style.display = 'none';
            userDashboard.style.display = 'block';
            document.getElementById('userName').textContent = currentUser.name;
            
            const userTypeBadge = document.getElementById('userTypeBadge');
            if (userTypeBadge) {
                if (currentUser.userType === 'customer') {
                    userTypeBadge.innerHTML = '<i class="fa-solid fa-user"></i> Customer Account';
                    userTypeBadge.className = 'user-type-badge customer';
                } else {
                    userTypeBadge.innerHTML = '<i class="fa-solid fa-children"></i> ECD Centre Account';
                    userTypeBadge.className = 'user-type-badge ecd';
                }
            }
            
            updateDashboardStats();
            displayOrderHistory();
        } else {
            authForms.style.display = 'block';
            userDashboard.style.display = 'none';
        }
    }
    
    // Update profile button in header
    const profileBtn = document.getElementById('profileBtn');
    if (profileBtn) {
        if (currentUser) {
            profileBtn.innerHTML = `<i class="fa-solid fa-user"></i> ${currentUser.name.split(' ')[0]}`;
        } else {
            profileBtn.innerHTML = `<i class="fa-solid fa-user"></i> Profile`;
        }
    }
}

// Update dashboard statistics
function updateDashboardStats() {
    const cartCount = document.getElementById('cartItemCount');
    const savingsDisplay = document.getElementById('savingsBalanceDisplay');
    const orderCount = document.getElementById('orderCount');
    
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    if (savingsDisplay) {
        const savingsBalance = parseFloat(localStorage.getItem('savingsBalance')) || 0;
        savingsDisplay.textContent = `R${savingsBalance.toFixed(2)}`;
    }
    
    if (orderCount) {
        const userOrders = orders.filter(order => order.userId === currentUser?.id);
        orderCount.textContent = userOrders.length;
    }
}

// Display order history
function displayOrderHistory() {
    const orderList = document.getElementById('orderHistoryList');
    if (!orderList) return;
    
    const userOrders = orders.filter(order => order.userId === currentUser?.id).reverse();
    
    if (userOrders.length === 0) {
        orderList.innerHTML = '<p class="no-orders">No orders yet. Start shopping!</p>';
        return;
    }
    
    orderList.innerHTML = userOrders.map(order => `
        <div class="order-item">
            <div class="order-date">
                <i class="fa-regular fa-calendar"></i> ${new Date(order.date).toLocaleDateString()}
            </div>
            <div><strong>Order #${order.id}</strong></div>
            <div>Items: ${order.items.length}</div>
            <div class="order-total">Total: R${order.total.toFixed(2)}</div>
            <div>Status: <span style="color: #27ae60;">${order.status}</span></div>
        </div>
    `).join('');
}

// ========== CHECKOUT SYSTEM ==========
let savingsApplied = 0;

function loadCheckoutPage() {
    if (!currentUser) {
        alert('Please login to proceed with checkout');
        window.location.href = 'profile.html';
        return;
    }
    
    displayCheckoutItems();
    
    const savingsAmount = parseFloat(localStorage.getItem('savingsBalance')) || 0;
    document.getElementById('availableSavings').textContent = `R${savingsAmount.toFixed(2)}`;
    
    const userData = users.find(u => u.id === currentUser.id);
    if (userData) {
        if (userData.userType === 'customer') {
            document.getElementById('fullName').value = userData.fullName || '';
            document.getElementById('phone').value = userData.phone || '';
        } else {
            document.getElementById('fullName').value = userData.ownerName || '';
            document.getElementById('phone').value = userData.phone || '';
        }
        document.getElementById('email').value = currentUser.email;
    }
}

function displayCheckoutItems() {
    const checkoutItemsDiv = document.getElementById('checkoutItems');
    if (!checkoutItemsDiv) return;
    
    if (cart.length === 0) {
        checkoutItemsDiv.innerHTML = '<p>Your cart is empty</p>';
        return;
    }
    
    checkoutItemsDiv.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <span class="checkout-item-name">${item.name}</span>
            <span class="checkout-item-quantity">x${item.quantity}</span>
            <span class="checkout-item-price">R${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 50;
    const total = subtotal + deliveryFee;
    
    document.getElementById('checkoutSubtotal').textContent = `R${subtotal.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `R${total.toFixed(2)}`;
}

function applySavingsToCheckout() {
    const savingsAmount = parseFloat(document.getElementById('savingsAmount').value);
    const savingsBalance = parseFloat(localStorage.getItem('savingsBalance')) || 0;
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 50;
    let total = subtotal + deliveryFee;
    
    if (isNaN(savingsAmount) || savingsAmount <= 0) {
        document.getElementById('savingsMessage').textContent = 'Please enter a valid amount';
        document.getElementById('savingsMessage').style.color = '#e74c3c';
        return;
    }
    
    if (savingsAmount > savingsBalance) {
        document.getElementById('savingsMessage').textContent = 'Insufficient savings balance';
        document.getElementById('savingsMessage').style.color = '#e74c3c';
        return;
    }
    
    if (savingsAmount > total) {
        document.getElementById('savingsMessage').textContent = `You can only apply up to R${total.toFixed(2)}`;
        document.getElementById('savingsMessage').style.color = '#e74c3c';
        return;
    }
    
    savingsApplied = savingsAmount;
    const newTotal = total - savingsApplied;
    document.getElementById('checkoutTotal').textContent = `R${newTotal.toFixed(2)}`;
    document.getElementById('savingsMessage').textContent = `R${savingsAmount.toFixed(2)} applied from savings!`;
    document.getElementById('savingsMessage').style.color = '#27ae60';
}

function placeOrder(event) {
    event.preventDefault();
    
    if (!currentUser) {
        alert('Please login to place an order');
        window.location.href = 'profile.html';
        return;
    }
    
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }
    
    const fullName = document.getElementById('fullName').value;
    const address = document.getElementById('address').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const paymentMethod = document.getElementById('paymentMethod').value;
    
    if (!fullName || !address || !phone || !email) {
        alert('Please fill in all delivery details');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 50;
    let total = subtotal + deliveryFee - savingsApplied;
    
    const newOrder = {
        id: Date.now(),
        userId: currentUser.id,
        items: [...cart],
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        savingsUsed: savingsApplied,
        total: total,
        deliveryDetails: { fullName, address, phone, email },
        paymentMethod: paymentMethod,
        date: new Date().toISOString(),
        status: 'Confirmed'
    };
    
    orders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    if (savingsApplied > 0) {
        let currentSavings = parseFloat(localStorage.getItem('savingsBalance')) || 0;
        currentSavings -= savingsApplied;
        localStorage.setItem('savingsBalance', currentSavings);
        
        let transactionHistory = JSON.parse(localStorage.getItem('transactionHistory')) || [];
        transactionHistory.push({
            id: Date.now(),
            type: 'withdraw',
            amount: savingsApplied,
            note: `Order payment - Order #${newOrder.id}`,
            method: 'Checkout',
            date: new Date().toISOString()
        });
        localStorage.setItem('transactionHistory', JSON.stringify(transactionHistory));
    }
    
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    
    alert(`Order placed successfully!\nOrder #${newOrder.id}\nTotal: R${total.toFixed(2)}\n\nThank you for shopping with ZimiseTPX!`);
    
    window.location.href = 'profile.html';
}

function checkout() {
    if (!currentUser) {
        alert('Please login to checkout');
        window.location.href = 'profile.html';
        return;
    }
    
    if (cart.length === 0) {
        alert('Your cart is empty. Add items to checkout.');
        return;
    }
    
    window.location.href = 'checkout.html';
}

// ========== ECD PORTAL FUNCTIONALITY ==========
let ecdCentres = JSON.parse(localStorage.getItem('ecdCentres')) || [];
let currentECDSession = JSON.parse(localStorage.getItem('currentECDSession')) || null;

function showMessage(message, type, containerId = 'registerForm') {
    const formContainer = document.getElementById(containerId);
    if (!formContainer) return;
    const existingMessage = formContainer.querySelector('.message-alert');
    if (existingMessage) existingMessage.remove();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-alert message-${type}`;
    messageDiv.innerHTML = `<i class="fa-solid fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
    
    const form = document.getElementById(containerId === 'registerForm' ? 'ecdRegistrationForm' : 'ecdLoginForm');
    if (form) {
        form.insertBefore(messageDiv, form.firstChild);
    }
    
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

function handleECDReregistration(event) {
    event.preventDefault();
    
    const centreName = document.getElementById('centreName').value.trim();
    const ownerName = document.getElementById('ownerName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const province = document.getElementById('province').value;
    const dsdNumber = document.getElementById('dsdNumber').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const termsAgree = document.getElementById('termsAgree').checked;
    
    if (!centreName || !ownerName || !email || !phone || !province || !password) {
        showMessage('Please fill in all required fields.', 'error', 'registerForm');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('Please enter a valid email address.', 'error', 'registerForm');
        return;
    }
    
    const phoneRegex = /^(\+27|0)[0-9]{9}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
        showMessage('Please enter a valid South African phone number.', 'error', 'registerForm');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long.', 'error', 'registerForm');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('Passwords do not match.', 'error', 'registerForm');
        return;
    }
    
    if (!termsAgree) {
        showMessage('Please confirm that you are an authorised representative.', 'error', 'registerForm');
        return;
    }
    
    if (ecdCentres.some(centre => centre.email === email)) {
        showMessage('This email is already registered.', 'error', 'registerForm');
        return;
    }
    
    const newCentre = {
        id: Date.now(),
        centreName,
        ownerName,
        email,
        phone,
        province,
        dsdNumber: dsdNumber || 'Not provided',
        password: btoa(password),
        registeredDate: new Date().toISOString()
    };
    
    ecdCentres.push(newCentre);
    localStorage.setItem('ecdCentres', JSON.stringify(ecdCentres));
    
    currentECDSession = {
        centreId: newCentre.id,
        centreName: newCentre.centreName,
        email: newCentre.email,
        ownerName: newCentre.ownerName
    };
    localStorage.setItem('currentECDSession', JSON.stringify(currentECDSession));
    
    showMessage('Registration successful! Welcome to the ECD Portal!', 'success', 'registerForm');
    document.getElementById('ecdRegistrationForm').reset();
    updateECDPortalUI();
    loadECDItems(true);
}

function handleECDSLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showMessage('Please enter both email and password.', 'error', 'loginForm');
        return;
    }
    
    const centre = ecdCentres.find(c => c.email === email);
    
    if (!centre) {
        showMessage('No account found with this email. Please register first.', 'error', 'loginForm');
        return;
    }
    
    if (btoa(password) !== centre.password) {
        showMessage('Incorrect password. Please try again.', 'error', 'loginForm');
        return;
    }
    
    currentECDSession = {
        centreId: centre.id,
        centreName: centre.centreName,
        email: centre.email,
        ownerName: centre.ownerName
    };
    localStorage.setItem('currentECDSession', JSON.stringify(currentECDSession));
    
    showMessage(`Welcome back, ${centre.centreName}!`, 'success', 'loginForm');
    document.getElementById('ecdLoginForm').reset();
    updateECDPortalUI();
    loadECDItems(true);
}

function handleECDSLogout() {
    currentECDSession = null;
    localStorage.removeItem('currentECDSession');
    updateECDPortalUI();
    loadECDItems(false);
    showMessage('Logged out successfully.', 'success', 'registerForm');
    
    const registerTab = document.getElementById('registerTabBtn');
    if (registerTab) registerTab.click();
}

function updateECDPortalUI() {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const portalToggle = document.querySelector('.portal-toggle');
    const publicRentalSection = document.getElementById('publicRentalSection');
    const ecdRentalSection = document.getElementById('ecdRentalSection');
    
    if (currentECDSession) {
        if (registerForm) registerForm.style.display = 'none';
        if (loginForm) loginForm.style.display = 'none';
        if (portalToggle) portalToggle.style.display = 'none';
        if (publicRentalSection) publicRentalSection.style.display = 'none';
        if (ecdRentalSection) ecdRentalSection.style.display = 'block';
        
        const rentalHeader = document.querySelector('.rental-header h2');
        if (rentalHeader) {
            rentalHeader.innerHTML = `<i class="fa-solid fa-print"></i> Welcome, ${currentECDSession.centreName}!`;
        }
    } else {
        if (registerForm) registerForm.style.display = 'block';
        if (loginForm) loginForm.style.display = 'none';
        if (portalToggle) portalToggle.style.display = 'flex';
        if (publicRentalSection) publicRentalSection.style.display = 'block';
        if (ecdRentalSection) ecdRentalSection.style.display = 'none';
    }
}

function initForgotPassword() {
    const modal = document.getElementById('forgotPasswordModal');
    const forgotLink = document.getElementById('forgotPasswordLink');
    const closeBtn = document.querySelector('.close');
    const sendResetBtn = document.getElementById('sendResetLink');
    
    if (forgotLink) {
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (modal) modal.style.display = 'block';
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            if (modal) modal.style.display = 'none';
        });
    }
    
    if (sendResetBtn) {
        sendResetBtn.addEventListener('click', () => {
            const resetEmail = document.getElementById('resetEmail').value;
            const centre = ecdCentres.find(c => c.email === resetEmail);
            
            if (centre) {
                alert(`Password reset link has been sent to ${resetEmail}\n\nDemo mode: Your password would be reset via email.`);
                if (modal) modal.style.display = 'none';
            } else {
                alert('No account found with this email address.');
            }
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            if (modal) modal.style.display = 'none';
        }
    });
}

// ========== LOAD FUNCTIONS ==========
function loadShopItems() {
    const shopGrid = document.getElementById('shopItems');
    if (shopGrid) {
        shopGrid.innerHTML = products.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="price">R${product.price.toFixed(2)}</div>
                    <button onclick="addToCart(${product.id}, 'shop')" class="add-to-cart">
                        <i class="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }
}

function loadECDItems(isLoggedIn = false) {
    const ecdGrid = document.getElementById('ecdItems');
    const publicGrid = document.getElementById('publicEcdItems');
    const multiplier = isLoggedIn ? 0.8 : 1;
    
    const ecdHTML = ecdItems.map(item => `
        <div class="ecd-card">
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="features-list">
                ${item.features.map(feature => `<span class="feature-tag"><i class="fa-solid fa-check"></i> ${feature}</span>`).join('')}
            </div>
            <p><i class="fa-solid fa-calendar-alt"></i> 
                ${isLoggedIn ? '<span style="color: #e74c3c;">Special Portal Price:</span>' : 'Rental:'} 
                R${(item.price * multiplier).toFixed(2)}/month
                ${isLoggedIn ? '<br><small style="color: green;">✓ 20% ECD Centre Discount Applied!</small>' : ''}
            </p>
            <button onclick="addToCart(${item.id}, 'ecd')" class="rent-btn">
                <i class="fa-solid fa-hand-holding-heart"></i> Rent Now
            </button>
        </div>
    `).join('');
    
    if (ecdGrid && isLoggedIn) {
        ecdGrid.innerHTML = ecdHTML;
    }
    
    if (publicGrid && !isLoggedIn) {
        publicGrid.innerHTML = ecdHTML;
    }
}

function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featuredProducts');
    if (featuredGrid) {
        const featured = products.slice(0, 3);
        featuredGrid.innerHTML = featured.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="price">R${product.price.toFixed(2)}</div>
                    <button onclick="addToCart(${product.id}, 'shop')" class="add-to-cart">
                        <i class="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
    }
}

// ========== CATEGORY FUNCTIONS ==========
function loadProductsByCategory(category = 'all') {
    const shopGrid = document.getElementById('shopItems');
    const categoryTitle = document.getElementById('categoryTitle');
    const closeBtn = document.getElementById('closeProductsBtn');
    
    if (!shopGrid) return;
    
    let filteredProducts = allProducts;
    let titleText = 'All Products';
    
    if (category !== 'all') {
        filteredProducts = allProducts.filter(product => product.category === category);
        switch(category) {
            case 'writing':
                titleText = 'Writing & Stationery Tools ✍️';
                break;
            case 'art':
                titleText = 'Art & Creative Supplies 🎨';
                break;
            case 'educational':
                titleText = 'Educational Kits & Puzzles 📚';
                break;
            case 'classroom':
                titleText = 'Classroom Consumables 🏫';
                break;
        }
    }
    
    if (categoryTitle) categoryTitle.textContent = titleText;
    
    if (closeBtn && category !== 'all') {
        closeBtn.style.display = 'block';
    } else if (closeBtn) {
        closeBtn.style.display = 'none';
    }
    
    shopGrid.style.opacity = '0';
    shopGrid.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        shopGrid.innerHTML = filteredProducts.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="price">R${product.price.toFixed(2)}</div>
                    <button onclick="addToCart(${product.id}, 'shop')" class="add-to-cart">
                        <i class="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `).join('');
        
        if (filteredProducts.length === 0) {
            shopGrid.innerHTML = '<p style="text-align: center; color: white; grid-column: 1/-1; padding: 3rem;">No products found in this category. Check back soon! 🎒</p>';
        }
        
        shopGrid.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        shopGrid.style.opacity = '1';
        shopGrid.style.transform = 'translateY(0)';
    }, 200);
}

function initCategories() {
    const categoryCards = document.querySelectorAll('.category-card');
    const closeBtn = document.getElementById('closeProductsBtn');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('view-category-btn') || 
                e.target.closest('.view-category-btn')) {
                return;
            }
            
            const category = card.getAttribute('data-category');
            if (category) {
                loadProductsByCategory(category);
                document.getElementById('productsDisplay').scrollIntoView({ 
                    behavior: 'smooth' 
                });
            }
        });
    });
    
    const categoryBtns = document.querySelectorAll('.view-category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const category = btn.getAttribute('data-category');
            if (category) {
                loadProductsByCategory(category);
                document.getElementById('productsDisplay').scrollIntoView({ 
                    behavior: 'smooth' 
                });
            }
        });
    });
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            loadProductsByCategory('all');
        });
    }
}

// ========== SAVINGS POCKET FUNCTIONS (WITHDRAW REMOVED) ==========
let savingsBalance = parseFloat(localStorage.getItem('savingsBalance')) || 0;
let transactionHistory = JSON.parse(localStorage.getItem('transactionHistory')) || [];

function updateSavingsDisplay() {
    const balanceElement = document.getElementById('availableBalance');
    if (balanceElement) {
        balanceElement.textContent = savingsBalance.toFixed(2);
    }
    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    if (!historyList) return;
    
    // Filter to only show deposit transactions
    const depositOnly = transactionHistory.filter(t => t.type === 'deposit');
    
    if (depositOnly.length === 0) {
        historyList.innerHTML = `
            <div class="no-history">
                <i class="fa-solid fa-clock" style="font-size: 2rem; margin-bottom: 0.5rem; opacity: 0.5;"></i>
                <p>No deposits yet</p>
                <small>Start saving for your stationery today!</small>
            </div>
        `;
        return;
    }
    
    historyList.innerHTML = depositOnly.slice().reverse().map(transaction => `
        <div class="history-item deposit">
            <div class="history-info">
                <div class="history-type deposit">
                    <i class="fa-solid fa-arrow-down"></i>
                    Deposit
                </div>
                <div class="history-amount">R${transaction.amount.toFixed(2)}</div>
                ${transaction.note ? `<div class="history-note"><i class="fa-solid fa-pen"></i> ${transaction.note}</div>` : ''}
                <div class="history-method"><i class="fa-solid fa-credit-card"></i> ${transaction.method}</div>
            </div>
            <div class="history-date">
                ${new Date(transaction.date).toLocaleDateString('en-ZA')}
                <br>
                <small>${new Date(transaction.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</small>
            </div>
        </div>
    `).join('');
}

function addTransaction(type, amount, note, method) {
    // Only allow deposit transactions
    if (type !== 'deposit') return;
    
    const transaction = {
        id: Date.now(),
        type: 'deposit',
        amount: amount,
        note: note || '',
        method: method,
        date: new Date().toISOString()
    };
    
    transactionHistory.push(transaction);
    localStorage.setItem('transactionHistory', JSON.stringify(transactionHistory));
    updateHistoryDisplay();
}

function depositMoney(amount, note, method) {
    if (amount <= 0) {
        alert('Please enter a valid amount');
        return false;
    }
    
    savingsBalance += amount;
    localStorage.setItem('savingsBalance', savingsBalance);
    addTransaction('deposit', amount, note, method);
    updateSavingsDisplay();
    
    const balanceElement = document.getElementById('availableBalance');
    if (balanceElement) {
        balanceElement.classList.add('updated');
        setTimeout(() => {
            balanceElement.classList.remove('updated');
        }, 300);
    }
    
    showNotification(`✨ Successfully deposited R${amount.toFixed(2)} to your Savings Pocket!`);
    return true;
}

// Withdraw function removed - funds are locked for stationery purchases only

function clearTransactionHistory() {
    if (confirm('⚠️ Are you sure you want to clear all transaction history? This action cannot be undone.')) {
        // Only clear deposit transactions
        transactionHistory = transactionHistory.filter(t => t.type !== 'deposit');
        localStorage.setItem('transactionHistory', JSON.stringify(transactionHistory));
        updateHistoryDisplay();
        showNotification('🗑️ Transaction history cleared successfully!');
    }
}

function initSavingsPocket() {
    const depositTab = document.querySelector('[data-action="deposit"]');
    const historyTab = document.querySelector('[data-action="history"]');
    const transactionForm = document.getElementById('transactionForm');
    const historySection = document.getElementById('historySection');
    const submitBtn = document.getElementById('submitTransaction');
    const quickAmountBtns = document.querySelectorAll('.quick-amount');
    const amountInput = document.getElementById('amount');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');
    
    function switchTab(action) {
        document.querySelectorAll('.action-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        if (action === 'deposit') {
            depositTab.classList.add('active');
            transactionForm.style.display = 'block';
            historySection.style.display = 'none';
            submitBtn.innerHTML = '<i class="fa-solid fa-save"></i> Save to Pocket';
            submitBtn.onclick = () => {
                const amount = parseFloat(amountInput.value);
                const note = document.getElementById('note').value;
                const method = document.getElementById('paymentMethod').value;
                if (!isNaN(amount) && amount > 0) {
                    depositMoney(amount, note, method);
                    amountInput.value = '';
                    document.getElementById('note').value = '';
                } else {
                    alert('Please enter a valid amount');
                }
            };
        } else if (action === 'history') {
            historyTab.classList.add('active');
            transactionForm.style.display = 'none';
            historySection.style.display = 'block';
            updateHistoryDisplay();
        }
    }
    
    if (depositTab) depositTab.addEventListener('click', () => switchTab('deposit'));
    if (historyTab) historyTab.addEventListener('click', () => switchTab('history'));
    
    quickAmountBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const amount = btn.getAttribute('data-amount');
            if (amountInput) amountInput.value = amount;
        });
    });
    
    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener('click', clearTransactionHistory);
    }
    
    updateSavingsDisplay();
    switchTab('deposit');
}

// ========== ENHANCED CHATBOT FUNCTIONALITY ==========
function initChatbot() {
    const sendBtn = document.getElementById('sendBtn');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (!sendBtn || !chatInput || !chatMessages) {
        console.log('Chatbot elements not found');
        return;
    }
    
    function addMessage(message, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
        messageDiv.innerHTML = `<div class="message-content">${message}</div>`;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function removeTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    function getBotResponse(userMessage) {
        const msg = userMessage.toLowerCase();
        
        if (msg.includes('product') || msg.includes('stationery') || msg.includes('pen') || msg.includes('notebook') || msg.includes('sell')) {
            return "📚 <strong>Our Stationery Products:</strong><br><br>• Premium Notebooks - R45.00<br>• Gel Pen Set - R35.00<br>• Art Markers (24pk) - R85.00<br>• Sticky Notes Pack - R25.00<br>• Drawing Sketchbook - R55.00<br>• Highlighter Set - R40.00<br><br>Visit our Shop page to see all products! 🛒";
        }
        else if (msg.includes('printer') || msg.includes('print') || msg.includes('rental')) {
            return "🖨️ <strong>Printer Rentals for ECD Centres:</strong><br><br>• <strong>Basic Inkjet Printer</strong> - R250/month<br>  Perfect for everyday printing needs<br><br>• <strong>Multifunctional Printer</strong> - R450/month<br>  All-in-one: Print, Scan, Copy, Fax<br><br>✨ <strong>Special Offer:</strong> Registered ECD centres get 20% discount! Register on our ECD page to qualify.";
        }
        else if (msg.includes('price') || msg.includes('cost') || msg.includes('how much')) {
            return "💰 <strong>Pricing Information:</strong><br><br>• Stationery products: R25 - R85<br>• Printer rentals: R250 - R450/month<br>• ECD centres get 20% off rentals!<br><br>Visit our Shop or ECD pages for complete details!";
        }
        else if (msg.includes('shipping') || msg.includes('delivery') || msg.includes('ship')) {
            return "🚚 <strong>Delivery Information:</strong><br><br>• Free shipping on orders over R500<br>• Standard delivery: 2-3 business days (major cities)<br>• Rural areas: 3-5 business days<br>• Printer rentals include free delivery and setup<br><br>You'll receive tracking info once your order ships!";
        }
        else if (msg.includes('return') || msg.includes('exchange') || msg.includes('refund')) {
            return "🔄 <strong>Returns & Exchanges:</strong><br><br>• Returns accepted within 14 days of purchase<br>• Items must be in original condition with packaging<br>• Refunds processed within 5-7 business days<br>• For printer rentals, contact us directly for support<br><br>Need help? Email us at support@zimisetpx.co.za";
        }
        else if (msg.includes('savings') || msg.includes('pocket') || msg.includes('save')) {
            return "💰 <strong>Savings Pocket:</strong><br><br>Save money for stationery purchases! Features:<br>• Deposit any amount anytime<br>• Quick deposit buttons: R50, R100, R250, R500, R1000<br>• Track all deposit history<br>• Use savings during checkout<br>• Funds are locked for stationery purchases only<br><br>Start saving today on our Shop page!";
        }
        else if (msg.includes('account') || msg.includes('profile') || msg.includes('register') || msg.includes('login')) {
            return "👤 <strong>Account Information:</strong><br><br>• Create a free account to save money and track orders<br>• Two account types: Customer (Parents) or ECD Centre<br>• Login to view order history and manage savings<br>• ECD centres get exclusive discounts on printer rentals<br><br>Visit our Profile page to get started!";
        }
        else if (msg.includes('ecd') || msg.includes('centre') || msg.includes('early childhood')) {
            return "🎓 <strong>ECD Centre Portal:</strong><br><br>• Register your ECD centre for exclusive benefits<br>• 20% discount on printer rentals<br>• Special portal pricing on all rentals<br>• Easy online registration<br>• Manage your centre's rentals online<br><br>Visit our ECD page to register today!";
        }
        else if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('good morning') || msg.includes('good afternoon')) {
            return "👋 Hello! Welcome to ZimiseTPX Stationery! I'm here to help you with:<br><br>• 📚 Stationery products and prices<br>• 🖨️ Printer rentals for ECD centres<br>• 🚚 Shipping and delivery<br>• 🔄 Returns and exchanges<br>• 💰 Savings Pocket<br><br>What would you like to know?";
        }
        else if (msg.includes('cart') || msg.includes('order') || msg.includes('checkout')) {
            return "🛒 <strong>Orders & Checkout:</strong><br><br>• Add items to cart using 'Add to Cart' buttons<br>• View cart summary by clicking the cart icon<br>• Proceed to checkout from your cart<br>• Use Savings Pocket to pay for orders<br>• Track order history in your Profile<br><br>Ready to shop? Visit our Shop page!";
        }
        else if (msg.includes('thank')) {
            return "😊 You're very welcome! Is there anything else I can help you with? If you're ready to shop, check out our <a href='shop.html' style='color: #0077ff; text-decoration: underline;'>Shop page</a>!";
        }
        else {
            return "🤔 I'm not sure I understand. I can help you with:<br><br>• 📚 Stationery products and prices<br>• 🖨️ Printer rentals for ECD centres<br>• 🚚 Shipping and delivery times<br>• 🔄 Returns and exchanges<br>• 💰 Savings Pocket<br>• 👤 Account and orders<br><br>Try asking something like 'What products do you sell?' or 'How much are printer rentals?'";
        }
    }
    
    function handleSend() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        addMessage(message, true);
        chatInput.value = '';
        
        showTypingIndicator();
        
        setTimeout(() => {
            removeTypingIndicator();
            const response = getBotResponse(message);
            addMessage(response, false);
        }, 800);
    }
    
    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    });
    
    const quickQuestions = document.querySelectorAll('.quick-question');
    quickQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const question = btn.getAttribute('data-question');
            if (question) {
                chatInput.value = question;
                handleSend();
            }
        });
    });
}

// ========== INITIALIZE AUTH PAGE ==========
function initAuthPage() {
    const loginForm = document.getElementById('userLoginForm');
    const registerForm = document.getElementById('userRegisterForm');
    const loginTab = document.getElementById('loginTabBtn');
    const registerTab = document.getElementById('registerTabBtn');
    const loginFormDiv = document.getElementById('loginForm');
    const registerFormDiv = document.getElementById('registerForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const userTypeSelect = document.getElementById('userType');
    const applySavingsBtn = document.getElementById('applySavingsBtn');
    const checkoutForm = document.getElementById('checkoutForm');
    
    if (loginForm) loginForm.addEventListener('submit', loginUser);
    if (registerForm) registerForm.addEventListener('submit', registerUser);
    if (logoutBtn) logoutBtn.addEventListener('click', logoutUser);
    if (userTypeSelect) userTypeSelect.addEventListener('change', toggleUserTypeFields);
    if (applySavingsBtn) applySavingsBtn.addEventListener('click', applySavingsToCheckout);
    if (checkoutForm) checkoutForm.addEventListener('submit', placeOrder);
    
    if (loginTab && registerTab) {
        loginTab.addEventListener('click', () => {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            loginFormDiv.style.display = 'block';
            registerFormDiv.style.display = 'none';
        });
        
        registerTab.addEventListener('click', () => {
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
            loginFormDiv.style.display = 'none';
            registerFormDiv.style.display = 'block';
        });
    }
    
    updateUserInterface();
    
    if (window.location.pathname.includes('checkout.html')) {
        loadCheckoutPage();
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // General functions
    updateCartDisplay();
    loadShopItems();
    loadECDItems(!!currentECDSession);
    loadFeaturedProducts();
    initChatbot();
    initAuthPage();
    
    // Cart button handler - opens enhanced cart modal
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showCartSummary();
        });
    }
    
    // ECD Portal initialization
    if (document.getElementById('ecdRegistrationForm')) {
        document.getElementById('ecdRegistrationForm').addEventListener('submit', handleECDReregistration);
        document.getElementById('ecdLoginForm').addEventListener('submit', handleECDSLogin);
        
        const registerTab = document.getElementById('registerTabBtn');
        const loginTab = document.getElementById('loginTabBtn');
        const registerFormDiv = document.getElementById('registerForm');
        const loginFormDiv = document.getElementById('loginForm');
        
        if (registerTab && loginTab) {
            registerTab.addEventListener('click', () => {
                registerTab.classList.add('active');
                loginTab.classList.remove('active');
                registerFormDiv.style.display = 'block';
                loginFormDiv.style.display = 'none';
            });
            
            loginTab.addEventListener('click', () => {
                loginTab.classList.add('active');
                registerTab.classList.remove('active');
                registerFormDiv.style.display = 'none';
                loginFormDiv.style.display = 'block';
            });
        }
        
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', handleECDSLogout);
        }
        
        updateECDPortalUI();
        initForgotPassword();
        loadECDItems(!!currentECDSession);
    }
    
    // Shop page initialization
    if (document.querySelector('.categories-section')) {
        loadProductsByCategory('all');
        initCategories();
        initSavingsPocket();
    }
});