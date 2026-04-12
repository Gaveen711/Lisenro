/* ============================================== */
/* ADMIN PAGE - NO DATABASE                       */
/* Orders are received via WhatsApp               */
/* ============================================== */

// The admin dashboard previously relied on Supabase for authentication
// and data storage. Since Supabase has been removed, orders and custom
// requests are now sent directly to WhatsApp.
//
// To view your orders, simply check your WhatsApp messages.

document.addEventListener('DOMContentLoaded', () => {
    const loginScreen = document.getElementById('login-screen');
    const dashboardScreen = document.getElementById('dashboard-screen');

    // Hide login, show the no-database notice
    if (loginScreen) loginScreen.classList.add('hidden');
    if (dashboardScreen) dashboardScreen.classList.remove('hidden');

    const userEmailDisplay = document.getElementById('user-email');
    if (userEmailDisplay) userEmailDisplay.innerText = 'No database configured';

    const ordersTbody = document.getElementById('orders-tbody');
    if (ordersTbody) {
        ordersTbody.innerHTML = `
            <tr>
                <td colspan="5" class="py-16 text-center">
                    <div class="flex flex-col items-center gap-4">
                        <svg class="w-16 h-16 text-brown-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                        </svg>
                        <p class="text-xl font-semibold text-brown-800">Orders arrive via WhatsApp</p>
                        <p class="text-brown-400 max-w-sm">
                            Database integration has been removed. All orders and custom cake requests are sent directly to your WhatsApp number.
                            Check your WhatsApp to manage incoming orders.
                        </p>
                    </div>
                </td>
            </tr>`;
    }

    const customTbody = document.getElementById('custom-tbody');
    if (customTbody) {
        customTbody.innerHTML = `
            <tr>
                <td colspan="5" class="py-16 text-center">
                    <div class="flex flex-col items-center gap-4">
                        <svg class="w-16 h-16 text-brown-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                        </svg>
                        <p class="text-xl font-semibold text-brown-800">Custom requests arrive via WhatsApp</p>
                        <p class="text-brown-400 max-w-sm">
                            Database integration has been removed. All custom cake requests are sent directly to your WhatsApp number.
                        </p>
                    </div>
                </td>
            </tr>`;
    }

    // Disable logout button (no session to end)
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) logoutBtn.classList.add('hidden');

    // Disable refresh button
    const refreshBtn = document.getElementById('refresh-btn');
    if (refreshBtn) refreshBtn.classList.add('hidden');
});
