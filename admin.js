// admin.js - Logic for the AKMV Multi-Vision Restaurant Admin Dashboard
(function() {
    'use strict';

    // --- UTILITY FUNCTIONS ---
    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => document.querySelectorAll(selector);
    const on = (element, event, handler) => element.addEventListener(event, handler);

    // --- DATA HELPERS ---
    const getData = () => window.AKMV.load();
    const saveData = (data) => window.AKMV.save(data);

    // --- STATE ---
    let currentPage = 'dashboard';

    // --- RENDER FUNCTIONS ---

    /**
     * Renders the main dashboard metrics and recent orders.
     */
    function renderDashboard() {
        const data = getData();

        // Calculate metrics
        const totalOrders = data.orders.length;
        const totalRevenue = data.orders
            .filter(o => o.status === 'completed')
            .reduce((sum, o) => sum + o.items.reduce((itemSum, i) => itemSum + (i.price * i.qty), 0), 0);
        const newReservations = data.reservations.filter(r => r.status === 'pending').length;
        const menuItemsCount = data.menu.length;

        // Update metric cards
        $('#metric-orders').textContent = totalOrders;
        $('#metric-revenue').textContent = `₹${totalRevenue.toFixed(2)}`;
        $('#metric-reservations').textContent = newReservations;
        $('#metric-menu-items').textContent = menuItemsCount;

        // Render recent orders table
        const recentOrders = data.orders.slice(-5).reverse();
        const recentOrdersTbody = $('#recent-orders-tbody');
        recentOrdersTbody.innerHTML = recentOrders.map(order => `
            <tr>
                <td>#${order.id.slice(0, 5)}</td>
                <td>${order.customer || 'Guest'}</td>
                <td>${new Date(order.created).toLocaleDateString()}</td>
                <td><span class="status-badge ${order.status}">${order.status}</span></td>
                <td>₹${order.items.reduce((sum, i) => sum + (i.price * i.qty), 0).toFixed(2)}</td>
            </tr>
        `).join('');
    }

    /**
     * Renders the full orders table with actions.
     */
    function renderOrders() {
        const data = getData();
        const ordersTbody = $('#orders-tbody');
        ordersTbody.innerHTML = data.orders.slice().reverse().map(order => `
            <tr>
                <td>#${order.id.slice(0, 5)}</td>
                <td>${order.customer || 'Guest'}</td>
                <td>${new Date(order.created).toLocaleString()}</td>
                <td>
                    <select class="status-select" data-id="${order.id}">
                        <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="confirmed" ${order.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                        <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </td>
                <td>₹${order.items.reduce((sum, i) => sum + (i.price * i.qty), 0).toFixed(2)}</td>
                <td class="action-buttons">
                    <button data-act="delete-order" data-id="${order.id}"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    }

    /**
     * Renders the reservations table with actions.
     */
    function renderReservations() {
        const data = getData();
        const reservationsTbody = $('#reservations-tbody');
        reservationsTbody.innerHTML = data.reservations.slice().reverse().map(res => `
            <tr>
                <td>${res.name}</td>
                <td>${res.phone}</td>
                <td>${res.date}</td>
                <td>${res.time}</td>
                <td>${res.guests}</td>
                <td>
                     <select class="reservation-status-select" data-id="${res.id}">
                        <option value="pending" ${res.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="confirmed" ${res.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                        <option value="cancelled" ${res.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </td>
                <td class="action-buttons">
                    <button data-act="delete-reservation" data-id="${res.id}"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    }

    /**
     * Renders the menu items table and handles form logic.
     */
    function renderMenu() {
        const data = getData();
        const menuTbody = $('#menu-tbody');
        menuTbody.innerHTML = data.menu.map(item => `
            <tr>
                <td>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <img src="${item.img}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;">
                        <strong>${item.name}</strong>
                    </div>
                </td>
                <td>₹${item.price.toFixed(2)}</td>
                <td>${item.category}</td>
                <td class="action-buttons">
                    <button data-act="edit-item" data-id="${item.id}"><i class="fas fa-edit"></i></button>
                    <button data-act="delete-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    }

    // --- UI & EVENT HANDLERS ---

    /**
     * Switches the visible admin page.
     */
    function showPage(pageId) {
        $$('.admin-page').forEach(p => p.classList.remove('active'));
        $(`#page-${pageId}`).classList.add('active');

        $$('.sidebar-nav a').forEach(a => a.classList.remove('active'));
        $(`a[data-page="${pageId}"]`).classList.add('active');

        currentPage = pageId;
        renderCurrentPage();
    }

    /**
     * Calls the appropriate render function for the current page.
     */
    function renderCurrentPage() {
        switch (currentPage) {
            case 'dashboard':
                renderDashboard();
                break;
            case 'orders':
                renderOrders();
                break;
            case 'reservations':
                renderReservations();
                break;
            case 'menu':
                renderMenu();
                break;
        }
    }

    /**
     * Handles clicks on various action buttons via event delegation.
     */
    function handleActions(e) {
        const target = e.target.closest('button, select');
        if (!target) return;

        const data = getData();
        let id, index, item;

        // Order status change
        if (target.matches('.status-select')) {
            id = target.dataset.id;
            index = data.orders.findIndex(o => o.id === id);
            if (index > -1) {
                data.orders[index].status = target.value;
                saveData(data);
                renderDashboard(); // Refresh dashboard too
            }
        }
        // Reservation status change
        else if (target.matches('.reservation-status-select')) {
            id = target.dataset.id;
            index = data.reservations.findIndex(r => r.id === id);
            if (index > -1) {
                data.reservations[index].status = target.value;
                saveData(data);
                renderDashboard(); // Refresh dashboard too
            }
        }
        // Delete actions
        else if (target.matches('[data-act^="delete-"]')) {
            const action = target.dataset.act;
            id = target.dataset.id;
            if (!confirm('Are you sure you want to delete this item?')) return;

            if (action === 'delete-order') {
                data.orders = data.orders.filter(o => o.id !== id);
            } else if (action === 'delete-reservation') {
                data.reservations = data.reservations.filter(r => r.id !== id);
            } else if (action === 'delete-item') {
                data.menu = data.menu.filter(i => i.id !== id);
            }
            saveData(data);
            renderCurrentPage();
        }
        // Edit menu item
        else if (target.matches('[data-act="edit-item"]')) {
            id = target.dataset.id;
            item = data.menu.find(i => i.id === id);
            if (item) {
                $('#item-id').value = item.id;
                $('#item-name').value = item.name;
                $('#item-category').value = item.category;
                $('#item-price').value = item.price;
                $('#item-img').value = item.img;
                $('#item-desc').value = item.desc;
                $('#form-title').textContent = 'Edit Menu Item';
                $('#add-item-form').scrollIntoView();
            }
        }
    }

    /**
     * Initializes all event listeners.
     */
    function init() {
        document.body.classList.add('admin-body');

        // Sidebar toggle
        on($('#sidebar-toggle'), 'click', () => {
            $('.sidebar').classList.toggle('collapsed');
        });

        // Sidebar navigation
        $$('.sidebar-nav a').forEach(a => {
            on(a, 'click', (e) => {
                // Only prevent default for internal page navigation
                if (a.dataset.page) {
                    e.preventDefault();
                    showPage(a.dataset.page);
                }
                // Links without data-page (like "Back to Site") will navigate normally
            });
        });

        // General action handler
        on($('.main-content'), 'change', handleActions);
        on($('.main-content'), 'click', handleActions);

        // Menu item form submission
        on($('#add-item-form'), 'submit', (e) => {
            e.preventDefault();
            const data = getData();
            const id = $('#item-id').value;
            const newItem = {
                id: id || 'i' + Math.random().toString(36).slice(2, 9),
                name: $('#item-name').value.trim(),
                category: $('#item-category').value.trim(),
                price: parseFloat($('#item-price').value) || 0,
                img: $('#item-img').value.trim() || 'assets/food1.svg',
                desc: $('#item-desc').value.trim(),
            };

            if (!newItem.name || !newItem.category || !newItem.price) {
                alert('Name, Category, and Price are required.');
                return;
            }

            const existingIndex = data.menu.findIndex(i => i.id === id);
            if (existingIndex > -1) {
                data.menu[existingIndex] = newItem; // Update
            } else {
                data.menu.push(newItem); // Add new
            }

            saveData(data);
            renderMenu();
            e.target.reset();
            $('#item-id').value = '';
            $('#form-title').textContent = 'Add New Item';
        });
        
        // Cancel edit button
        on($('#cancel-edit'), 'click', (e) => {
            e.preventDefault();
            $('#add-item-form').reset();
            $('#item-id').value = '';
            $('#form-title').textContent = 'Add New Item';
        });

        // Initial render
        showPage('dashboard');
    }

    // --- INITIALIZATION ---
    document.addEventListener('DOMContentLoaded', init);

})();

