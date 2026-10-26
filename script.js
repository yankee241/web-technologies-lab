// 1. Ввод имени пользователя с защитой от null (кнопка "Отмена")
const inputName = prompt("Введите ваше имя:", "Елизавета");
const userName = inputName || "Гость";

// Данные: массив из 7 чисел (дневная выручка в рублях).
// Цифры снижены, чтобы средняя выручка была < 5000, но остался день > 10000
const dailyRevenues = [11000, 2000, 3000, 2500, 1500, 4000, 3000];

// 2. Функции

function calculateSum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

function filterHighRevenue(arr) {
    let highDays = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 10000) {
            highDays.push(arr[i]);
        }
    }
    return highDays;
}

// ИСПРАВЛЕНИЕ 1: Логика подсчета дней с низкой выручкой вынесена в функцию
function countLowRevenue(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] <= 3000) {
            count++;
        }
    }
    const share = (count / arr.length) * 100;
    return { count, share };
}

// 3. Вычисления
const totalRevenue = calculateSum(dailyRevenues);
const maxRevenue = findMax(dailyRevenues);
const highRevenueDaysCount = filterHighRevenue(dailyRevenues).length;
const averageRevenue = totalRevenue / dailyRevenues.length;

// Вызов новой функции и деструктуризация результата
const lowRevenueStats = countLowRevenue(dailyRevenues);

// 4. Вывод результатов
alert(`Привет, ${userName}! Общая выручка — ${totalRevenue} ₽, в ${highRevenueDaysCount} днях показатели были высокими.`);

console.log(`Максимальная дневная выручка: ${maxRevenue} ₽`);
console.log(`Количество дней с низкой выручкой (<= 3000 ₽): ${lowRevenueStats.count}`);
console.log(`Доля дней с низкой выручкой: ${lowRevenueStats.share.toFixed(2)}%`);

// ИСПРАВЛЕНИЕ 2: Теперь среднее значение = 3857.14 ₽, условие сработает
if (averageRevenue < 5000) {
    console.log("Стоит проанализировать причины низкой выручки");
}