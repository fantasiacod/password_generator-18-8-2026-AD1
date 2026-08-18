const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const lengthVal = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const copyEl = document.getElementById('copy');
const saveEl = document.getElementById('save');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');
const complexityPercentage = document.getElementById('complexity-percentage');

const randomFunc = {
    lower: getRandomLower,
    upper: getRandomUpper,
    number: getRandomNumber,
    symbol: getRandomSymbol
};

// Update length display
lengthEl.addEventListener('input', (e) => {
    lengthVal.innerText = e.target.value;
    resultEl.maxLength = e.target.value;
    
    // إذا كان طول النص الحالي أكبر من القيمة الجديدة، قم بقصه
    if (resultEl.value.length > e.target.value) {
        resultEl.value = resultEl.value.substring(0, e.target.value);
        updateStrength(resultEl.value);
    }
});

// Update strength when typing manually
resultEl.addEventListener('input', (e) => {
    updateStrength(e.target.value);
});

// Generate password event
generateEl.addEventListener('click', () => {
    const length = +lengthEl.value;
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    resultEl.value = generatePassword(hasLower, hasUpper, hasNumber, hasSymbol, length);
    updateStrength(resultEl.value);
});

// Copy password event
copyEl.addEventListener('click', () => {
    if (!resultEl.value) {
        return;
    }
    navigator.clipboard.writeText(resultEl.value).then(() => {
        alert('تم نسخ كلمة المرور إلى الحافظة!');
    });
});

// Save to text file event
saveEl.addEventListener('click', () => {
    if (!resultEl.value) {
        alert('الرجاء توليد كلمة مرور أولاً.');
        return;
    }
    const blob = new Blob([resultEl.value], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'password.txt';
    link.click();
    URL.revokeObjectURL(link.href);
});

// Generate Password Function
function generatePassword(lower, upper, number, symbol, length) {
    let generatedPassword = '';
    const typesCount = lower + upper + number + symbol;
    const typesArr = [{ lower }, { upper }, { number }, { symbol }].filter(item => Object.values(item)[0]);

    if (typesCount === 0) {
        return '';
    }

    // Create a pool of characters
    let availableChars = '';
    if(lower) availableChars += 'abcdefghijklmnopqrstuvwxyz';
    if(upper) availableChars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if(number) availableChars += '0123456789';
    if(symbol) availableChars += '!@#$%^&*(){}[]=<>/,.';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * availableChars.length);
        generatedPassword += availableChars[randomIndex];
    }

    return generatedPassword;
}

// Calculate strength
function updateStrength(password) {
    let complexity = 0;
    
    if (password.length >= 8) complexity += 10;
    if (password.length >= 12) complexity += 20;
    if (password.length >= 16) complexity += 20;
    if (password.length >= 24) complexity += 10;

    if (/[a-z]/.test(password)) complexity += 10;
    if (/[A-Z]/.test(password)) complexity += 10;
    if (/[0-9]/.test(password)) complexity += 10;
    if (/[^a-zA-Z0-9]/.test(password)) complexity += 10;

    // Cap at 100
    complexity = Math.min(100, complexity);
    
    // Update UI
    complexityPercentage.innerText = complexity + '%';
    strengthBar.style.width = complexity + '%';

    if (complexity <= 30) {
        strengthBar.style.backgroundColor = '#e74c3c'; // Red
        strengthText.innerText = 'ضعيفة';
        strengthText.style.color = '#e74c3c';
    } else if (complexity <= 60) {
        strengthBar.style.backgroundColor = '#f1c40f'; // Yellow
        strengthText.innerText = 'متوسطة';
        strengthText.style.color = '#f1c40f';
    } else if (complexity <= 80) {
        strengthBar.style.backgroundColor = '#3498db'; // Blue
        strengthText.innerText = 'قوية';
        strengthText.style.color = '#3498db';
    } else {
        strengthBar.style.backgroundColor = '#2ecc71'; // Green
        strengthText.innerText = 'قوية جداً';
        strengthText.style.color = '#2ecc71';
    }
}

// Generator functions
function getRandomLower() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}

function getRandomUpper() {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}

function getRandomNumber() {
    return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
}

function getRandomSymbol() {
    const symbols = '!@#$%^&*(){}[]=<>/,.';
    return symbols[Math.floor(Math.random() * symbols.length)];
}

// Generate initial password on load
resultEl.maxLength = lengthEl.value;
generateEl.click();
