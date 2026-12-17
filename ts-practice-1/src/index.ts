import { createBook, markAsRead, getBookInfo, countReadBooks } from "./library";

let studentName: string = "Виталий";
let studentAge: number = 20;
let isEnrolled: boolean = true;
let middleName: null = null;
let hobby: undefined = undefined;

let city = "Санкт-Петербург"; // string
let population = 5_600_000; // number
let isCapital = false; // boolean

console.log("Студент:", studentName, studentAge, isEnrolled, middleName, hobby);
console.log("Примеры вывода типов:", city, population, isCapital);

function formatPrice(value: number): string {
  return value.toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " ₽";
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function logMessage(message: string): void {
  console.log(message);
}

function repeat(text: string, times: number = 2): string {
  return text.repeat(times);
}

function describeUser(name: string, age?: number): string {
  if (age !== undefined) return `${name}, возраст: ${age}`;
  return name;
}

console.log(formatPrice(1234.5));
console.log(clamp(15, 0, 10));
logMessage("Привет");
console.log(repeat("abc"));
console.log(describeUser("Иван"));
console.log(describeUser("Иван", 25));

function returnUndefined(): undefined {
  return undefined;
}
console.log("Явный undefined:", returnUndefined());

const books = [
  createBook("1984", "Джордж Оруэлл", 1949),
  createBook("Мастер и Маргарита", "Михаил Булгаков", 1967),
  createBook("Преступление и наказание", "Фёдор Достоевский", 1866),
];

if (books[0] && books[2]) {
  books[0] = markAsRead(books[0]);
  books[2] = markAsRead(books[2]);
}

books.forEach((book) => console.log(getBookInfo(book)));
console.log(`Прочитано книг: ${countReadBooks(books)}`);
