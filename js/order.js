'use strict';

const orderForm = document.getElementById('orderForm');
const studentNameInput = document.getElementById('studentName');
const studentClassSelect = document.getElementById('studentClass');
const selectedDishInput = document.getElementById('selectedDish');
const quantityInput = document.getElementById('quantity');
const commentInput = document.getElementById('comment');
const orderPrice = document.getElementById('orderPrice');
const orderSummary = document.getElementById('orderSummary');

let selectedDish = null;

// Інкремент Б: самостійна перевірка кількості
function isValidQuantity(value) {
    if (value === null || value === undefined || String(value).trim() === '') {
        return false;
    }
    const numberValue = Number(value);
    return Number.isInteger(numberValue) && numberValue >= 1 && numberValue <= 5;
}

function updatePriceDisplay() {
    if (!selectedDish) {
        orderPrice.textContent = 'Вартість: оберіть страву';
        return;
    }

    const total = calculateTotal();
    if (total === null) {
        orderPrice.textContent = `Ціна за порцію: ${selectedDish.price} грн`;
    } else {
        orderPrice.textContent = `Вартість: ${total} грн (${selectedDish.price} грн × ${Number(quantityInput.value)})`;
    }
}

// Інкремент А: зв'язок картки страви з формою
function selectDish(dish) {
    selectedDish = dish;
    selectedDishInput.value = dish.name;
    setFieldError('selectedDish', '');
    updatePriceDisplay();
    orderSummary.hidden = true;
    document.getElementById('order').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const error = document.getElementById(({
        studentName: 'nameError',
        studentClass: 'classError',
        selectedDish: 'dishError',
        quantity: 'quantityError'
    })[fieldId]);
    input.setAttribute('aria-invalid', String(Boolean(message)));
    error.textContent = message;
}

// Інкремент Б: повна валідація полів форми
function validateOrder() {
    let isValid = true;

    const cleanName = studentNameInput.value.trim();
    if (cleanName.length < 2) {
        setFieldError('studentName', "Введіть ім’я (щонайменше 2 символи).");
        isValid = false;
    } else {
        setFieldError('studentName', '');
    }

    if (!studentClassSelect.value) {
        setFieldError('studentClass', 'Оберіть клас зі списку.');
        isValid = false;
    } else {
        setFieldError('studentClass', '');
    }

    if (!selectedDish || selectedDishInput.value.trim() === '') {
        setFieldError('selectedDish', 'Оберіть страву в меню.');
        isValid = false;
    } else {
        setFieldError('selectedDish', '');
    }

    if (!isValidQuantity(quantityInput.value)) {
        setFieldError('quantity', 'Вкажіть цілу кількість порцій від 1 до 5.');
        isValid = false;
    } else {
        setFieldError('quantity', '');
    }

    return isValid;
}

// Інкремент В: розрахунок вартості
function calculateTotal() {
    if (!selectedDish || !isValidQuantity(quantityInput.value)) {
        return null;
    }
    return selectedDish.price * Number(quantityInput.value);
}

// Інкремент В: скидання попереднього успішного підсумку
function resetConfirmation() {
    orderSummary.hidden = true;
    updatePriceDisplay();
}

orderForm.addEventListener('input', resetConfirmation);
orderForm.addEventListener('change', resetConfirmation);

orderForm.addEventListener('submit', event => {
    event.preventDefault();
    orderSummary.hidden = true;

    if (!validateOrder()) {
        return;
    }

    const total = calculateTotal();
    const cleanName = studentNameInput.value.trim();
    const studentClass = studentClassSelect.value;
    const qty = Number(quantityInput.value);
    const comment = commentInput.value.trim();

    orderSummary.textContent =
        `Дані перевірено. Навчальне замовлення сформовано. Замовлення не надіслано. ` +
        `Учень: ${cleanName} (${studentClass}). Страва: ${selectedDish.name} × ${qty} = ${total} грн.` +
        (comment ? ` Коментар: ${comment}` : '');
    orderSummary.hidden = false;
});

window.CanteenOrder = { selectDish, isValidQuantity };