import { supabase } from './supabaseClient.js';

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const loginForm = document.getElementById('admin-login-form');
const loginError = document.getElementById('login-error');
const userEmailDisplay = document.getElementById('user-email');
const logoutBtn = document.getElementById('logout-btn');

const tabOrders = document.getElementById('tab-orders');
const tabCustom = document.getElementById('tab-custom');
const viewOrders = document.getElementById('view-orders');
const viewCustom = document.getElementById('view-custom');
const refreshBtn = document.getElementById('refresh-btn');

const dataLoading = document.getElementById('data-loading');
const dataError = document.getElementById('data-error');
const ordersTbody = document.getElementById('orders-tbody');
const customTbody = document.getElementById('custom-tbody');

let currentView = 'orders'; // 'orders' or 'custom'

/* ============================================== */
/* INITIALIZATION & AUTHENTICATION */
/* ============================================== */

// Check if user is already logged in on page load
async function checkAuth() {
    if (!supabase) {
        showError("Supabase environment variables are missing. Please configure .env.local.");
        return;
    }

    const { data: { session } } = await supabase.auth.getSession();
    
    if (session) {
        // User is logged in
        showDashboard(session.user);
    } else {
        // Wait for login
        loginScreen.classList.remove('hidden');
        dashboardScreen.classList.add('hidden');
    }
}

// Handle Login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.classList.add('hidden');
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const submitBtn = loginForm.querySelector('button[type="submit"]');
    
    submitBtn.innerText = 'Signing In...';
    submitBtn.disabled = true;

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;
        
        // Success
        showDashboard(data.user);
    } catch (error) {
        loginError.innerText = error.message;
        loginError.classList.remove('hidden');
    } finally {
        submitBtn.innerText = 'Sign In';
        submitBtn.disabled = false;
    }
});

// Handle Logout
logoutBtn.addEventListener('click', async () => {
    await supabase.auth.signOut();
    dashboardScreen.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    // Clear data table contents
    ordersTbody.innerHTML = '';
    customTbody.innerHTML = '';
});

// UI state swap when authenticated
function showDashboard(user) {
    loginScreen.classList.add('hidden');
    dashboardScreen.classList.remove('hidden');
    userEmailDisplay.innerText = user.email;
    loadData();
}

/* ============================================== */
/* DATA FETCHING & RENDERING */
/* ============================================== */

async function loadData() {
    dataError.classList.add('hidden');
    dataLoading.classList.remove('hidden');
    
    try {
        if (currentView === 'orders') {
            await fetchAndRenderOrders();
        } else {
            await fetchAndRenderCustom();
        }
    } catch (err) {
        showError(err.message);
    } finally {
        dataLoading.classList.add('hidden');
    }
}

refreshBtn.addEventListener('click', () => {
    loadData();
});

function showError(msg) {
    dataError.innerText = msg;
    dataError.classList.remove('hidden');
}

// Fetch Standard Orders
async function fetchAndRenderOrders() {
    const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;

    if (data.length === 0) {
        ordersTbody.innerHTML = '<tr><td colspan="5" class="py-10 text-center text-brown-400">No orders found yet.</td></tr>';
        return;
    }

    ordersTbody.innerHTML = data.map(order => `
        <tr class="hover:bg-cream/50 transition-colors">
            <td class="py-4 px-6">
                <div class="text-sm font-semibold">${new Date(order.created_at).toLocaleDateString()}</div>
                <div class="text-xs text-brown-400">${new Date(order.created_at).toLocaleTimeString()}</div>
            </td>
            <td class="py-4 px-6">
                <div class="font-bold text-brown-800">${order.customer_name}</div>
                <div class="text-sm text-brown-700">${order.customer_email}</div>
                <div class="text-sm text-brown-400">${order.customer_phone}</div>
            </td>
            <td class="py-4 px-6">
                <div class="font-bold text-gold">${order.cake_name}</div>
                <div class="text-sm mt-1">Size: ${order.size}</div>
                <div class="text-xs mt-1 italic max-w-xs truncate" title="${order.special_requests || 'No notes'}">${order.special_requests || 'No special requests'}</div>
            </td>
            <td class="py-4 px-6 font-semibold">${new Date(order.delivery_date).toLocaleDateString()}</td>
            <td class="py-4 px-6">
                ${renderStatusDropdown('orders', order.id, order.status)}
            </td>
        </tr>
    `).join('');
}

// Fetch Custom Requests
async function fetchAndRenderCustom() {
    const { data, error } = await supabase
        .from('custom_requests')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;

    if (data.length === 0) {
        customTbody.innerHTML = '<tr><td colspan="5" class="py-10 text-center text-brown-400">No custom requests found.</td></tr>';
        return;
    }

    customTbody.innerHTML = data.map(req => `
        <tr class="hover:bg-cream/50 transition-colors">
            <td class="py-4 px-6">
                <div class="text-sm font-semibold">${new Date(req.created_at).toLocaleDateString()}</div>
                <div class="text-xs text-brown-400">${new Date(req.created_at).toLocaleTimeString()}</div>
            </td>
            <td class="py-4 px-6">
                <div class="font-bold text-brown-800">${req.customer_name}</div>
                <div class="text-sm text-brown-700">${req.customer_email}</div>
                <div class="text-sm text-brown-400">${req.customer_phone}</div>
            </td>
            <td class="py-4 px-6">
                <div class="font-bold text-gold">${req.occasion}</div>
                <div class="text-sm">Flavor: ${req.preferred_flavor || '-'} | Size: ${req.approx_size || '-'}</div>
                <div class="text-sm">Budget: ${req.budget || '-'}</div>
                <div class="text-xs mt-1 italic max-w-xs truncate" title="${req.description}">${req.description}</div>
            </td>
            <td class="py-4 px-6 font-semibold">${new Date(req.delivery_date).toLocaleDateString()}</td>
            <td class="py-4 px-6">
                ${renderStatusDropdown('custom_requests', req.id, req.status)}
            </td>
        </tr>
    `).join('');
}

/* ============================================== */
/* TAB SWITCHING & STATUS UPDATES */
/* ============================================== */

// Tabs
tabOrders.addEventListener('click', () => {
    currentView = 'orders';
    viewOrders.classList.remove('hidden');
    viewCustom.classList.add('hidden');
    tabOrders.classList.replace('text-brown-400', 'text-white');
    tabOrders.classList.replace('hover:text-brown-800', 'bg-brown-800');
    tabCustom.classList.replace('text-white', 'text-brown-400');
    tabCustom.classList.replace('bg-brown-800', 'hover:text-brown-800');
    loadData();
});

tabCustom.addEventListener('click', () => {
    currentView = 'custom';
    viewCustom.classList.remove('hidden');
    viewOrders.classList.add('hidden');
    tabCustom.classList.replace('text-brown-400', 'text-white');
    tabCustom.classList.replace('hover:text-brown-800', 'bg-brown-800');
    tabOrders.classList.replace('text-white', 'text-brown-400');
    tabOrders.classList.replace('bg-brown-800', 'hover:text-brown-800');
    loadData();
});

// Dropdown Helper
function renderStatusDropdown(table, id, currentStatus) {
    const statuses = ['Pending', 'Confirmed', 'Baking', 'Delivered', 'Cancelled'];
    const options = statuses.map(s => 
        `<option value="${s}" ${s === currentStatus ? 'selected' : ''}>${s}</option>`
    ).join('');

    return `
        <select 
            onchange="window.updateStatus('${table}', '${id}', this.value)"
            class="bg-white border border-sand px-3 py-1 rounded-md text-sm font-semibold focus:outline-none focus:border-gold cursor-pointer"
        >
            ${options}
        </select>
    `;
}

// Global update status function so it can be called from injected HTML
window.updateStatus = async function(table, id, newStatus) {
    try {
        const { error } = await supabase
            .from(table)
            .update({ status: newStatus })
            .eq('id', id);
            
        if (error) throw error;
        // Optionally show a tiny toast, or just do nothing on success
    } catch (error) {
        alert("Failed to update status: " + error.message);
        loadData(); // refresh to revert view
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', checkAuth);
