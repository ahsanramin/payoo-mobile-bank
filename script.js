let appData = { balance: 45000, transactions: [{ title: "Electricity Bill", date: "Today 01:44 AM", type: "bill", amount: -50 }, { title: "Bank Deposit", date: "Today 01:44 AM", type: "deposit", amount: 1000 }, { title: "Mobile Recharge", date: "Today 01:44 AM", type: "recharge", amount: -20 }] };

function loadData() { const saved = localStorage.getItem('payoo-app-data'); if (saved) { appData = JSON.parse(saved); } else { saveData(); } }

function saveData() { localStorage.setItem('payoo-app-data', JSON.stringify(appData)); }

function showToast(message, color = 'success') { const toastContainer = document.getElementById('toast-container'); if (!toastContainer) return; const toast = document.createElement('div');
    toast.className = `alert alert-${color} shadow-lg mb-2`;
    toast.innerHTML = `<span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.5s';
        setTimeout(() => toast.remove(), 500); }, 3000); }

function updateBalanceUI() { const balanceEl = document.getElementById('balance'); const balanceElHome = document.getElementById('balance-home'); if (balanceEl) balanceEl.innerText = appData.balance.toLocaleString('en-US'); if (balanceElHome) balanceElHome.innerText = appData.balance.toLocaleString('en-US');
    saveData(); }

function renderTransactions() { const txList = document.getElementById('transactions-list'); const latestTxList = document.getElementById('latest-payments-list'); if (txList) { txList.innerHTML = '';
        [...appData.transactions].reverse().forEach(tx => { const item = document.createElement('div');
            item.className = 'flex items-center gap-4 bg-base-200 p-4 rounded-xl hover:bg-base-300 transition-colors'; let iconClass = 'bg-primary/20 text-primary'; let icon = 'fas fa-landmark'; if (tx.type === 'bill') { iconClass = 'bg-warning/20 text-warning';
                icon = 'fas fa-bolt'; } if (tx.type === 'bonus') { iconClass = 'bg-warning/20 text-warning';
                icon = 'fas fa-gift'; } if (tx.type === 'cashout') { iconClass = 'bg-accent/20 text-accent';
                icon = 'fas fa-hand-holding-usd'; } if (tx.type === 'transfer') { iconClass = 'bg-success/20 text-success';
                icon = 'fas fa-paper-plane'; } if (tx.type === 'recharge') { iconClass = 'bg-success/20 text-success';
                icon = 'fas fa-mobile-alt'; }
            item.innerHTML = `<div class="w-10 h-10 rounded-full ${iconClass} flex items-center justify-center"><i class="${icon}"></i></div><div class="flex-1"><h3 class="font-semibold">${tx.title}</h3><p class="text-xs opacity-60">${tx.date}</p></div><div class="text-${tx.amount > 0 ? 'success' : 'error'} font-bold">${tx.amount > 0 ? '+' : ''}$${Math.abs(tx.amount)}</div><i class="fas fa-ellipsis-v opacity-50"></i>`;
            txList.appendChild(item); }); } if (latestTxList) { latestTxList.innerHTML = '';
        [...appData.transactions].reverse().slice(0, 4).forEach(tx => { const item = document.createElement('div');
            item.className = 'flex items-center gap-4 bg-base-200 p-4 rounded-xl hover:bg-base-300 transition-colors'; let iconClass = 'bg-primary/20 text-primary'; let icon = 'fas fa-landmark'; if (tx.type === 'bill') { iconClass = 'bg-warning/20 text-warning';
                icon = 'fas fa-bolt'; } if (tx.type === 'bonus') { iconClass = 'bg-warning/20 text-warning';
                icon = 'fas fa-gift'; } if (tx.type === 'cashout') { iconClass = 'bg-accent/20 text-accent';
                icon = 'fas fa-hand-holding-usd'; } if (tx.type === 'transfer') { iconClass = 'bg-success/20 text-success';
                icon = 'fas fa-paper-plane'; } if (tx.type === 'recharge') { iconClass = 'bg-success/20 text-success';
                icon = 'fas fa-mobile-alt'; }
            item.innerHTML = `<div class="w-10 h-10 rounded-full ${iconClass} flex items-center justify-center"><i class="${icon}"></i></div><div class="flex-1"><h3 class="font-semibold">${tx.title}</h3><p class="text-xs opacity-60">${tx.date}</p></div><i class="fas fa-ellipsis-v opacity-50"></i>`;
            latestTxList.appendChild(item); }); } }
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const savedTheme = localStorage.getItem('payoo-theme');
if (savedTheme) htmlElement.setAttribute('data-theme', savedTheme);
if (themeToggle) { themeToggle.addEventListener('click', () => { const newTheme = htmlElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('payoo-theme', newTheme); }); }
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileMenuBtn && mobileMenu) mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
document.querySelectorAll('a[href^="#"]').forEach(anchor => { anchor.addEventListener('click', function(e) { e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' }); }); });
window.addEventListener('scroll', () => { const reveals = document.querySelectorAll('.reveal'); const windowHeight = window.innerHeight;
    reveals.forEach(reveal => { const elementTop = reveal.getBoundingClientRect().top; if (elementTop < windowHeight - 150) reveal.classList.add('active'); }); });
const counters = document.querySelectorAll('.counter');
const speed = 200;
counters.forEach(counter => { const updateCount = () => { const target = +counter.getAttribute('data-target'); const count = +counter.innerText; const inc = target / speed; if (count < target) { counter.innerText = Math.ceil(count + inc);
            setTimeout(updateCount, 20); } else { counter.innerText = target; } };
    updateCount(); });
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => { if (window.scrollY > 50) navbar.classList.add('nav-scrolled');
    else navbar.classList.remove('nav-scrolled'); const scrollTopBtn = document.getElementById('scroll-top'); if (scrollTopBtn) { if (window.scrollY > 500) scrollTopBtn.style.display = 'block';
        else scrollTopBtn.style.display = 'none'; } });
const scrollTopBtn = document.getElementById('scroll-top');
if (scrollTopBtn) scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
const handleLogin = (e) => { e.preventDefault(); const mobile = document.getElementById('mobile').value; const pin = document.getElementById('pin').value; if (mobile && pin.length === 4) { showToast('Login Successful!', 'success');
        setTimeout(() => { window.location.href = 'home.html'; }, 1000); } else { showToast('Please enter a valid mobile and 4-digit PIN!', 'error'); } };
const handleAddMoney = (e) => { e.preventDefault(); const amount = parseFloat(document.getElementById('add-amount').value); const pin = document.getElementById('add-pin').value; if (amount > 0 && pin === '1234') { appData.balance += amount;
        appData.transactions.push({ title: "Added Money", date: new Date().toLocaleString(), type: "deposit", amount: amount });
        saveData();
        updateBalanceUI();
        renderTransactions();
        showToast(`$${amount} Added Successfully!`, 'success');
        e.target.reset(); } else { showToast("Failed! Amount must be positive and PIN must be '1234'", 'error'); } };
const handleCashout = (e) => { e.preventDefault(); const amount = parseFloat(document.getElementById('cashout-amount').value); const pin = document.getElementById('cashout-pin').value; if (amount > 0 && pin === '1234' && amount <= appData.balance) { appData.balance -= amount;
        appData.transactions.push({ title: "Cashout", date: new Date().toLocaleString(), type: "cashout", amount: -amount });
        saveData();
        updateBalanceUI();
        renderTransactions();
        showToast(`$${amount} Cashed Out Successfully!`, 'success');
        e.target.reset(); } else { showToast("Failed! Insufficient balance or incorrect PIN!", 'error'); } };
const handleTransfer = (e) => { e.preventDefault(); const amount = parseFloat(document.getElementById('transfer-amount').value); const pin = document.getElementById('transfer-pin').value; if (amount > 0 && pin === '1234' && amount <= appData.balance) { appData.balance -= amount;
        appData.transactions.push({ title: "Transfer Money", date: new Date().toLocaleString(), type: "transfer", amount: -amount });
        saveData();
        updateBalanceUI();
        renderTransactions();
        showToast(`$${amount} Transferred Successfully!`, 'success');
        e.target.reset(); } else { showToast("Failed! Insufficient balance or incorrect PIN!", 'error'); } };
const handleBonus = (e) => { e.preventDefault(); const coupon = document.getElementById('bonus-coupon').value; if (coupon === "PAYOO50") { appData.balance += 50;
        appData.transactions.push({ title: "Bonus Redeemed", date: new Date().toLocaleString(), type: "bonus", amount: 50 });
        saveData();
        updateBalanceUI();
        renderTransactions();
        showToast("$50 Bonus Redeemed Successfully!", 'success');
        e.target.reset(); } else { showToast("Invalid Coupon! Use 'PAYOO50'", 'error'); } };
const handleBillPay = (e) => { e.preventDefault(); const amount = parseFloat(document.getElementById('bill-amount').value); const pin = document.getElementById('bill-pin').value; if (amount > 0 && pin === '1234' && amount <= appData.balance) { appData.balance -= amount;
        appData.transactions.push({ title: "Bill Payment", date: new Date().toLocaleString(), type: "bill", amount: -amount });
        saveData();
        updateBalanceUI();
        renderTransactions();
        showToast(`$${amount} Bill Paid Successfully!`, 'success');
        e.target.reset(); } else { showToast("Failed! Insufficient balance or incorrect PIN!", 'error'); } };
document.addEventListener('DOMContentLoaded', () => { loadData();
    updateBalanceUI();
    renderTransactions(); });