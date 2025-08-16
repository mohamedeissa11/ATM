// بيانات الحسابات
const accounts = [
    { pin: "1234", balance: 5000 },
    { pin: "5678", balance: 10000 },
    { pin: "0000", balance: 2500 }
];

let currentAccount = null;

// تسجيل الدخول
function login() {
    const pin = document.getElementById('pin').value;
    const account = accounts.find(acc => acc.pin === pin);

    if (account) {
        currentAccount = account;
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('service-section').style.display = 'block';
        document.getElementById('result').style.display = 'none';
    } else {
        alert('رمز الدخول غير صحيح!');
    }
}

// اختيار الخدمة
function selectService(service) {
    switch (service) {
        case 'withdraw':
            withdraw();
            break;
        case 'deposit':
            deposit();
            break;
        case 'balance':
            checkBalance();
            break;
        case 'cancel':
            cancel();
            break;
    }
}

// سحب
function withdraw() {
    const amountStr = prompt("أدخل مبلغ السحب:");
    const amount = parseFloat(amountStr);

    if (isNaN(amount) || amount <= 0) {
        alert("المبلغ غير صحيح.");
        return;
    }
    if (amount > currentAccount.balance) {
        alert("لا يوجد رصيد كافٍ.");
    } else {
        currentAccount.balance -= amount;
        showMessage(`تم سحب ${amount} بنجاح. الرصيد الحالي: ${currentAccount.balance}`);
    }
}

// إيداع
function deposit() {
    const amountStr = prompt("أدخل مبلغ الإيداع:");
    const amount = parseFloat(amountStr);

    if (isNaN(amount) || amount <= 0) {
        alert("المبلغ غير صحيح.");
        return;
    }
    currentAccount.balance += amount;
    showMessage(`تم إيداع ${amount} بنجاح. الرصيد الحالي: ${currentAccount.balance}`);
}

// معرفة الرصيد
function checkBalance() {
    showMessage(`رصيدك الحالي هو: ${currentAccount.balance}`);
}

// إلغاء
function cancel() {
    showMessage("شكرًا لاستخدامك ماكينة الصرف.");
    currentAccount = null;
    document.getElementById('service-section').style.display = 'none';
    document.getElementById('login-section').style.display = 'block';
    document.getElementById('pin').value = '';
}

// عرض رسالة في الصفحة
function showMessage(message) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerText = message;
    resultDiv.style.display = 'block';
}
