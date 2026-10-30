// ==============================
// ЗАДАНИЯ НА РАБОТУ СО СТРОКАМИ
// ==============================

// 1. Первая буква заглавная
function capitalizeFirstLetter(str) {
    if (str.length === 0) return str;
    return str[0].toUpperCase() + str.slice(1);
}

// 2. Переворот строки
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 3. Подсчёт гласных букв
function countVowels(str) {
    const matches = str.match(/[aeiou]/gi);
    return matches ? matches.length : 0;
}

// 4. Обрезка строки
function truncateText(str, maxLength) {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength) + "...";
}

// 5. Удаление пробелов
function removeSpaces(str) {
    return str.replace(/\s/g, "");
}


// ==============================
// ЗАДАНИЯ НА РАБОТУ С МАССИВАМИ
// ==============================

// 1. Сумма всех чисел массива
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// 2. Фильтрация чётных чисел
function filterEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

// 3. Поиск максимального числа
function findMax(arr) {
    return Math.max(...arr);
}

// 4. Расплющивание массива на один уровень
function flattenArray(arr) {
    return arr.flat(1);
}

// 5. Удаление повторяющихся значений
function uniqueValues(arr) {
    return [...new Set(arr)];
}


// ==============================
// ЗАДАНИЯ НА РАБОТУ С ЦИКЛАМИ
// ==============================

// 1. Вывод чисел от 1 до n
function printNumbers(n) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
}

// 2. Вычисление факториала
function calculateFactorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

// 3. Таблица умножения от 1 до 10
function generateMultiplicationTable() {
    for (let n = 1; n <= 10; n++) {
        for (let i = 1; i <= 10; i++) {
            console.log(`${n} * ${i} = ${n * i}`);
        }
    }
}

// 4. Сумма цифр числа
function sumOfDigits(num) {
    let sum = 0;

    while (num > 0) {
        sum += num % 10;
        num = Math.floor(num / 10);
    }

    return sum;
}

// 5. Повторение строки без метода repeat()
function repeatString(str, count) {
    let result = "";

    for (let i = 0; i < count; i++) {
        result += str;
    }

    return result;
}
