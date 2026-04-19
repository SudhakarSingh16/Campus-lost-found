// ===== CAMPUS LOST & FOUND PORTAL - MAIN SCRIPT =====

// ===== STATE MANAGEMENT =====
let appState = {
    allItems: [],
    filteredItems: [],
    userPosts: [],
    currentUser: null,
    darkMode: localStorage.getItem('darkMode') === 'true' || false,
    currentPage: 'home',
    isAdmin: true, // Set to true to enable admin features
};

// ===== SAMPLE DATA =====
const sampleItems = [
    {
        id: 1,
        itemName: 'Black Wallet',
        category: 'Wallet',
        type: 'lost',
        description: 'Black leather wallet with college ID and some cash. Very important documents inside.',
        location: 'Library',
        date: '2024-04-15',
        status: 'pending',
        postedBy: 'John Doe',
        studentId: 'STU001',
        email: 'john.doe@college.edu',
        phone: '+1-555-0101',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23000" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="40" fill="white" text-anchor="middle" dy=".3em"%3E💼%3C/text%3E%3C/svg%3E',
        createdAt: new Date('2024-04-15'),
    },
    {
        id: 2,
        itemName: 'AirPods Pro',
        category: 'Earbuds',
        type: 'found',
        description: 'White AirPods Pro found in the canteen near the coffee counter. Works perfectly.',
        location: 'Canteen',
        date: '2024-04-14',
        status: 'approved',
        postedBy: 'Sarah Smith',
        studentId: 'STU002',
        email: 'sarah.smith@college.edu',
        phone: '+1-555-0102',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23fff" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="40" fill="black" text-anchor="middle" dy=".3em"%3E🎧%3C/text%3E%3C/svg%3E',
        createdAt: new Date('2024-04-14'),
    },
    {
        id: 3,
        itemName: 'Red USB-C Charger',
        category: 'Charger',
        type: 'found',
        description: 'Red USB-C charger found in Lab 105. Need original device for return.',
        location: 'Lab',
        date: '2024-04-13',
        status: 'approved',
        postedBy: 'Mike Johnson',
        studentId: 'STU003',
        email: 'mike.johnson@college.edu',
        phone: '+1-555-0103',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23ff0000" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="40" fill="white" text-anchor="middle" dy=".3em"%3E🔌%3C/text%3E%3C/svg%3E',
        createdAt: new Date('2024-04-13'),
    },
    {
        id: 4,
        itemName: 'College ID Card',
        category: 'ID Card',
        type: 'lost',
        description: 'Blue college ID card lost somewhere on campus. Needed urgently for exam.',
        location: 'Classroom',
        date: '2024-04-12',
        status: 'approved',
        postedBy: 'Emma Wilson',
        studentId: 'STU004',
        email: 'emma.wilson@college.edu',
        phone: '+1-555-0104',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%230066ff" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="40" fill="white" text-anchor="middle" dy=".3em"%3E🆔%3C/text%3E%3C/svg%3E',
        createdAt: new Date('2024-04-12'),
    },
    {
        id: 5,
        itemName: 'Blue Water Bottle',
        category: 'Bottle',
        type: 'found',
        description: 'Blue stainless steel water bottle found near the ground. Contains small stickers.',
        location: 'Ground',
        date: '2024-04-11',
        status: 'approved',
        postedBy: 'Alex Brown',
        studentId: 'STU005',
        email: 'alex.brown@college.edu',
        phone: '+1-555-0105',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%230099ff" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="40" fill="white" text-anchor="middle" dy=".3em"%3E🧊%3C/text%3E%3C/svg%3E',
        createdAt: new Date('2024-04-11'),
    },
    {
        id: 6,
        itemName: 'Physics Textbook',
        category: 'Books',
        type: 'lost',
        description: 'Physics textbook with my notes. Lost on campus. Urgent!',
        location: 'Library',
        date: '2024-04-10',
        status: 'approved',
        postedBy: 'David Lee',
        studentId: 'STU006',
        email: 'david.lee@college.edu',
        phone: '+1-555-0106',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23ff6600" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="40" fill="white" text-anchor="middle" dy=".3em"%3E📚%3C/text%3E%3C/svg%3E',
        createdAt: new Date('2024-04-10'),
    },
    {
        id: 7,
        itemName: 'Silver Keys',
        category: 'Keys',
        type: 'found',
        description: 'Set of silver keys with red keychain found in hostel lobby.',
        location: 'Hostel',
        date: '2024-04-09',
        status: 'pending',
        postedBy: 'Lisa Anderson',
        studentId: 'STU007',
        email: 'lisa.anderson@college.edu',
        phone: '+1-555-0107',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23c0c0c0" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="40" fill="black" text-anchor="middle" dy=".3em"%3E🔑%3C/text%3E%3C/svg%3E',
        createdAt: new Date('2024-04-09'),
    },
    {
        id: 8,
        itemName: 'MacBook Pro 14"',
        category: 'Laptop',
        type: 'lost',
        description: 'Space gray MacBook Pro with university stickers. Very valuable. $2000+',
        location: 'Lab',
        date: '2024-04-08',
        status: 'approved',
        postedBy: 'Tom Harris',
        studentId: 'STU008',
        email: 'tom.harris@college.edu',
        phone: '+1-555-0108',
        image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23333" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="40" fill="white" text-anchor="middle" dy=".3em"%3E💻%3C/text%3E%3C/svg%3E',
        createdAt: new Date('2024-04-08'),
    },
];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Load data from localStorage
    loadFromLocalStorage();

    // If no items in localStorage, use sample data
    if (appState.allItems.length === 0) {
        appState.allItems = sampleItems;
        saveToLocalStorage();
    }

    // Initialize dark mode
    if (appState.darkMode) {
        document.body.classList.add('dark-mode');
    }

    // Setup event listeners
    setupEventListeners();

    // Render initial UI
    renderAllItems();
    updateAdminDashboard();
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Dark mode toggle
    document.getElementById('dark-mode-toggle').addEventListener('click', toggleDarkMode);

    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const target = link.getAttribute('href').substring(1);
                scrollToSection(target);
            }
        });
    });

    // Mobile hamburger menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Search and filter
    document.getElementById('searchInput')?.addEventListener('input', applyFilters);
    document.getElementById('categoryFilter')?.addEventListener('change', applyFilters);
    document.getElementById('statusFilter')?.addEventListener('change', applyFilters);
    document.getElementById('typeFilter')?.addEventListener('change', applyFilters);
    document.getElementById('adminSearch')?.addEventListener('input', filterAdminTable);

    // Post form
    document.getElementById('postItemForm')?.addEventListener('submit', handlePostItemSubmit);

    // Image upload
    const imageInput = document.getElementById('itemImage');
    if (imageInput) {
        imageInput.addEventListener('change', handleImageUpload);
        document.querySelector('.upload-placeholder')?.addEventListener('click', () => {
            imageInput.click();
        });
    }

    // Claim form
    document.getElementById('claimForm')?.addEventListener('submit', handleClaimSubmit);

    // Contact form
    document.getElementById('contactForm')?.addEventListener('submit', handleContactSubmit);

    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) {
                closeModal(modal.id);
            }
        });
    });

    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });

    // FAQ toggle
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            faqItem.classList.toggle('active');
        });
    });
}

// ===== DARK MODE =====
function toggleDarkMode() {
    appState.darkMode = !appState.darkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', appState.darkMode);
    showToast('Dark mode ' + (appState.darkMode ? 'enabled' : 'disabled'), 'info');
}

// ===== SEARCH AND FILTER =====
function applyFilters() {
    const searchTerm = document.getElementById('searchInput')?.value?.toLowerCase() || '';
    const category = document.getElementById('categoryFilter')?.value || '';
    const status = document.getElementById('statusFilter')?.value || '';
    const type = document.getElementById('typeFilter')?.value || '';

    appState.filteredItems = appState.allItems.filter(item => {
        const matchesSearch = searchTerm === '' || 
            item.itemName.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm) ||
            item.location.toLowerCase().includes(searchTerm) ||
            item.studentId.toLowerCase().includes(searchTerm);

        const matchesCategory = category === '' || item.category === category;
        const matchesStatus = status === '' || item.status === status;
        const matchesType = type === '' || item.type === type;

        // Only show approved items to regular users
        const isApproved = item.status === 'approved' || item.status === 'returned';
        const showItem = appState.isAdmin ? matchesSearch && matchesCategory && matchesStatus && matchesType : 
                        (isApproved && matchesSearch && matchesCategory && matchesStatus && matchesType);

        return showItem;
    });

    renderAllItems();
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('typeFilter').value = '';
    appState.filteredItems = appState.allItems.filter(item => 
        item.status === 'approved' || item.status === 'returned' || appState.isAdmin
    );
    renderAllItems();
    showToast('Filters reset', 'info');
}

// ===== RENDERING FUNCTIONS =====
function renderAllItems() {
    renderLostItems();
    renderFoundItems();
}

function renderLostItems() {
    const container = document.getElementById('lost-items-container');
    const emptyState = document.getElementById('no-lost-items');

    if (!container) return;

    const lostItems = appState.filteredItems.filter(item => item.type === 'lost');

    if (lostItems.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    container.innerHTML = lostItems.map(item => createItemCard(item)).join('');

    // Add event listeners to new cards
    attachCardEventListeners(container);
}

function renderFoundItems() {
    const container = document.getElementById('found-items-container');
    const emptyState = document.getElementById('no-found-items');

    if (!container) return;

    const foundItems = appState.filteredItems.filter(item => item.type === 'found');

    if (foundItems.length === 0) {
        container.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';
    container.innerHTML = foundItems.map(item => createItemCard(item)).join('');

    // Add event listeners to new cards
    attachCardEventListeners(container);
}

function createItemCard(item) {
    const statusClass = `badge-status-${item.status}`;
    const statusLabel = item.status.charAt(0).toUpperCase() + item.status.slice(1);

    return `
        <div class="item-card" data-item-id="${item.id}">
            <img src="${item.image}" alt="${item.itemName}" class="item-image" onclick="showItemDetails(${item.id})">
            <div class="item-content">
                <h3 class="item-name">${item.itemName}</h3>
                <div class="item-badges">
                    <span class="badge badge-category">${item.category}</span>
                    <span class="badge ${statusClass}">${statusLabel}</span>
                </div>
                <div class="item-info">
                    <div class="item-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${item.location}</span>
                    </div>
                    <div class="item-date">
                        <i class="fas fa-calendar"></i>
                        <span>${formatDate(item.date)}</span>
                    </div>
                </div>
                <p class="item-description">${item.description}</p>
                <div class="item-actions">
                    ${item.type === 'found' ? `
                        <button class="btn btn-primary" onclick="openClaimModal(${item.id})">
                            <i class="fas fa-check-circle"></i> Claim Item
                        </button>
                    ` : ''}
                    <button class="btn btn-secondary" onclick="openContactModal(${item.id})">
                        <i class="fas fa-envelope"></i> Contact
                    </button>
                </div>
            </div>
        </div>
    `;
}

function attachCardEventListeners(container) {
    container.querySelectorAll('.item-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// ===== ITEM DETAILS MODAL =====
function showItemDetails(itemId) {
    const item = appState.allItems.find(i => i.id === itemId);
    if (!item) return;

    const content = document.getElementById('itemDetailsContent');
    content.innerHTML = `
        <img src="${item.image}" alt="${item.itemName}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 20px;">
        <div style="background: var(--light-bg); padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h3 style="margin-bottom: 10px;">${item.itemName}</h3>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
                <div>
                    <strong>Category:</strong> ${item.category}
                </div>
                <div>
                    <strong>Type:</strong> ${item.type === 'lost' ? '😢 Lost' : '😊 Found'}
                </div>
                <div>
                    <strong>Location:</strong> ${item.location}
                </div>
                <div>
                    <strong>Date:</strong> ${formatDate(item.date)}
                </div>
                <div>
                    <strong>Status:</strong> ${item.status.toUpperCase()}
                </div>
                <div>
                    <strong>Posted By:</strong> ${item.postedBy}
                </div>
            </div>
        </div>
        <div style="margin-bottom: 20px;">
            <strong>Description:</strong>
            <p style="margin-top: 10px; line-height: 1.6;">${item.description}</p>
        </div>
        <div style="background: var(--light-bg); padding: 20px; border-radius: 8px;">
            <strong>Contact Information:</strong>
            <p style="margin-top: 10px;">
                📧 ${item.email}<br>
                📞 ${item.phone}
            </p>
        </div>
    `;

    openModal('itemDetailsModal');
}

// ===== MODALS =====
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function openClaimModal(itemId) {
    document.getElementById('claimItemId').value = itemId;
    document.getElementById('claimForm').reset();
    openModal('claimModal');
}

function openContactModal(itemId) {
    const item = appState.allItems.find(i => i.id === itemId);
    if (!item) return;

    document.getElementById('contactItemId').value = itemId;
    document.getElementById('contactDetails').innerHTML = `
        <div style="background: var(--light-bg); padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <p><strong>${item.itemName}</strong> - ${item.category}</p>
            <p style="font-size: 0.9rem; color: var(--light-text);">Posted by ${item.postedBy}</p>
        </div>
    `;
    document.getElementById('contactForm').reset();
    openModal('contactModal');
}

// ===== FORM HANDLERS =====
function handlePostItemSubmit(e) {
    e.preventDefault();

    // Validation
    if (!validatePostForm()) {
        return;
    }

    // Create new item object
    const newItem = {
        id: appState.allItems.length + 1,
        itemName: document.getElementById('itemName').value,
        category: document.getElementById('category').value,
        type: document.querySelector('input[name="itemType"]:checked').value,
        description: document.getElementById('description').value,
        location: document.getElementById('location').value,
        date: document.getElementById('date').value,
        status: 'pending',
        postedBy: document.getElementById('fullName').value,
        studentId: document.getElementById('studentId').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        image: getImageData() || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext x="50%" y="50%" font-size="40" fill="gray" text-anchor="middle" dy=".3em"%3E📦%3C/text%3E%3C/svg%3E',
        createdAt: new Date(),
    };

    // Add to state and storage
    appState.allItems.push(newItem);
    saveToLocalStorage();

    // Show success message
    showToast('Item posted successfully! Admin will review it soon.', 'success');

    // Reset form
    document.getElementById('postItemForm').reset();
    document.getElementById('imagePreview').innerHTML = '';

    // Scroll to listings
    setTimeout(() => {
        scrollToSection(newItem.type === 'lost' ? 'lost-section' : 'found-section');
    }, 1000);
}

function validatePostForm() {
    const fields = [
        { id: 'fullName', errorId: 'fullNameError', message: 'Please enter your full name' },
        { id: 'studentId', errorId: 'studentIdError', message: 'Please enter your student ID' },
        { id: 'email', errorId: 'emailError', message: 'Please enter a valid email' },
        { id: 'phone', errorId: 'phoneError', message: 'Please enter a phone number' },
        { id: 'itemName', errorId: 'itemNameError', message: 'Please enter item name' },
        { id: 'category', errorId: 'categoryError', message: 'Please select a category' },
        { id: 'description', errorId: 'descriptionError', message: 'Please enter a description' },
        { id: 'date', errorId: 'dateError', message: 'Please select a date' },
        { id: 'location', errorId: 'locationError', message: 'Please select a location' },
    ];

    let isValid = true;

    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const errorEl = document.getElementById(field.errorId);
        const value = input.value.trim();

        if (!value || (field.id === 'email' && !isValidEmail(value))) {
            errorEl.textContent = field.message;
            errorEl.classList.add('show');
            isValid = false;
        } else {
            errorEl.textContent = '';
            errorEl.classList.remove('show');
        }
    });

    return isValid;
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function handleImageUpload(e) {
    const files = e.target.files;
    if (files.length === 0) return;

    const file = files[0];

    // Validate file type
    if (!file.type.startsWith('image/')) {
        showToast('Please upload an image file', 'error');
        return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
        showToast('Image size must be less than 5MB', 'error');
        return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onload = (event) => {
        displayImagePreview(event.target.result);
    };
    reader.readAsDataURL(file);
}

function displayImagePreview(imageData) {
    const preview = document.getElementById('imagePreview');
    const previewHtml = `
        <div class="preview-item">
            <img src="${imageData}" alt="Preview">
            <button type="button" class="preview-remove" onclick="removeImagePreview()">×</button>
        </div>
    `;
    preview.innerHTML = previewHtml;

    // Store the image data in a global variable
    window.uploadedImageData = imageData;
}

function removeImagePreview() {
    document.getElementById('imagePreview').innerHTML = '';
    document.getElementById('itemImage').value = '';
    window.uploadedImageData = null;
}

function getImageData() {
    return window.uploadedImageData || null;
}

function handleClaimSubmit(e) {
    e.preventDefault();

    const itemId = parseInt(document.getElementById('claimItemId').value);
    const claimName = document.getElementById('claimName').value;
    const claimStudentId = document.getElementById('claimStudentId').value;
    const claimProof = document.getElementById('claimProof').value;
    const claimContact = document.getElementById('claimContact').value;

    if (!claimName || !claimStudentId || !claimProof || !claimContact) {
        showToast('Please fill all fields', 'error');
        return;
    }

    // Create notification
    const item = appState.allItems.find(i => i.id === itemId);
    showToast(`Claim request sent to ${item.postedBy}! They will contact you soon.`, 'success');

    // Reset form and close modal
    document.getElementById('claimForm').reset();
    closeModal('claimModal');
}

function handleContactSubmit(e) {
    e.preventDefault();

    const itemId = parseInt(document.getElementById('contactItemId').value);
    const contactName = document.getElementById('contactName').value;
    const contactEmail = document.getElementById('contactEmail').value;
    const contactMessage = document.getElementById('contactMessage').value;

    if (!contactName || !contactEmail || !contactMessage) {
        showToast('Please fill all fields', 'error');
        return;
    }

    // Create notification
    const item = appState.allItems.find(i => i.id === itemId);
    showToast(`Message sent to ${item.postedBy}! Check your email for their response.`, 'success');

    // Reset form and close modal
    document.getElementById('contactForm').reset();
    closeModal('contactModal');
}

// ===== ADMIN DASHBOARD =====
function updateAdminDashboard() {
    if (!appState.isAdmin) return;

    const stats = calculateStats();

    document.getElementById('totalPosts').textContent = stats.total;
    document.getElementById('lostCount').textContent = stats.lost;
    document.getElementById('foundCount').textContent = stats.found;
    document.getElementById('returnedCount').textContent = stats.returned;
    document.getElementById('pendingCount').textContent = stats.pending;

    renderAdminTable();
}

function calculateStats() {
    const items = appState.allItems;
    return {
        total: items.length,
        lost: items.filter(i => i.type === 'lost').length,
        found: items.filter(i => i.type === 'found').length,
        returned: items.filter(i => i.status === 'returned').length,
        pending: items.filter(i => i.status === 'pending').length,
    };
}

function renderAdminTable() {
    const tbody = document.getElementById('adminTableBody');
    const noItems = document.getElementById('no-items-admin');

    if (!tbody) return;

    if (appState.allItems.length === 0) {
        tbody.innerHTML = '';
        noItems.style.display = 'block';
        return;
    }

    noItems.style.display = 'none';
    tbody.innerHTML = appState.allItems.map((item, index) => `
        <tr>
            <td><img src="${item.image}" alt="${item.itemName}" class="table-image"></td>
            <td>${item.itemName}</td>
            <td>${item.category}</td>
            <td>${item.type === 'lost' ? '😢 Lost' : '😊 Found'}</td>
            <td>${item.postedBy}</td>
            <td>
                <span class="badge badge-status-${item.status}">${item.status.toUpperCase()}</span>
            </td>
            <td>${formatDate(item.date)}</td>
            <td>
                ${item.status === 'pending' ? `
                    <button class="btn btn-primary" onclick="approveItem(${item.id})" style="padding: 6px 12px; font-size: 0.85rem;">
                        Approve
                    </button>
                    <button class="btn btn-reset" onclick="rejectItem(${item.id})" style="padding: 6px 12px; font-size: 0.85rem; margin-left: 5px;">
                        Reject
                    </button>
                ` : `
                    <button class="btn btn-reset" onclick="markReturned(${item.id})" style="padding: 6px 12px; font-size: 0.85rem;" 
                        ${item.status === 'returned' ? 'disabled' : ''}>
                        ${item.status === 'returned' ? 'Returned' : 'Mark Returned'}
                    </button>
                `}
                <button class="btn btn-reset" onclick="deleteItem(${item.id})" style="padding: 6px 12px; font-size: 0.85rem; margin-left: 5px; background: rgba(239, 68, 68, 0.1); color: var(--danger-color); border-color: var(--danger-color);">
                    Delete
                </button>
            </td>
        </tr>
    `).join('');
}

function approveItem(itemId) {
    const item = appState.allItems.find(i => i.id === itemId);
    if (item) {
        item.status = 'approved';
        saveToLocalStorage();
        updateAdminDashboard();
        showToast('Item approved!', 'success');
    }
}

function rejectItem(itemId) {
    const item = appState.allItems.find(i => i.id === itemId);
    if (item) {
        item.status = 'rejected';
        saveToLocalStorage();
        updateAdminDashboard();
        showToast('Item rejected!', 'warning');
    }
}

function markReturned(itemId) {
    const item = appState.allItems.find(i => i.id === itemId);
    if (item) {
        item.status = 'returned';
        saveToLocalStorage();
        updateAdminDashboard();
        showToast('Item marked as returned!', 'success');
    }
}

function deleteItem(itemId) {
    if (confirm('Are you sure you want to delete this item?')) {
        appState.allItems = appState.allItems.filter(i => i.id !== itemId);
        saveToLocalStorage();
        updateAdminDashboard();
        renderAllItems();
        showToast('Item deleted!', 'warning');
    }
}

function filterAdminTable() {
    const searchTerm = document.getElementById('adminSearch')?.value?.toLowerCase() || '';
    const tbody = document.getElementById('adminTableBody');

    if (!tbody) return;

    const rows = tbody.querySelectorAll('tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// ===== UTILITY FUNCTIONS =====
function formatDate(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu if open
        document.querySelector('.nav-menu')?.classList.remove('active');
    }
}

// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== LOCAL STORAGE =====
function saveToLocalStorage() {
    localStorage.setItem('campusLostFound_items', JSON.stringify(appState.allItems));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('campusLostFound_items');
    if (saved) {
        try {
            appState.allItems = JSON.parse(saved);
        } catch (e) {
            console.error('Error loading from localStorage:', e);
            appState.allItems = [];
        }
    }
}

// ===== TOGGLE FAQ =====
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    faqItem.classList.toggle('active');
}

// ===== PAGE VISIBILITY =====
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        // Page is visible - refresh data if needed
        renderAllItems();
        updateAdminDashboard();
    }
});

// ===== PRELOAD ANIMATIONS =====
window.addEventListener('load', () => {
    // Trigger animations for visible elements
    document.querySelectorAll('.fade-in-up').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        setTimeout(() => {
            el.style.transition = 'all 0.8s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Close modal with Escape key
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            closeModal(modal.id);
        });
    }

    // Dark mode toggle with Ctrl+Shift+D
    if (e.ctrlKey && e.shiftKey && e.code === 'KeyD') {
        e.preventDefault();
        toggleDarkMode();
    }
});

// ===== CONSOLE GREETING =====
console.log(
    '%c🎓 Campus Lost & Found Portal',
    'font-size: 20px; font-weight: bold; color: #6366f1;'
);
console.log(
    '%cA community-driven platform helping students reunite with their lost belongings on campus.',
    'font-size: 12px; color: #64748b;'
);
console.log(
    '%cVersion 1.0.0 | Built with HTML, CSS & JavaScript',
    'font-size: 11px; color: #94a3b8;'
);
