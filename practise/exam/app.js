// // data types in javascript4
// // let name = "John"; // string
// // let age = 30; // number
// // let isStudent = true; // boolean
// // let hobbies = ["reading", "traveling", "swimming"]; // array
// // let address = { street: "123 Main St", city: "New York" }; // object
// // let score; // undefined
// // let salary = null; // null

// // let car;
// // let cars = ["Saab", "Volvo", "BMW"];
// // for (let i = 0; i < cars.length; i++) {
// //     car+=cars[i]+"</br>"
// // }

// // let x = 0;

// // do {
// //   console.log(x);
// //   x++;
// // } while (x > 5);
// // let i = 0;

// // while (i < 3) {
// //   console.log(i);
// //   i++;
// // }

// let i = 5;

// let text1 = "Hello";
// let text2 = "World";
// let text3 = text1.concat(" ", text2);
// console.log(text3); // Output: Hello World

// let str1 = "Hello";
// let str2 = "World";
// console.log(str1.concat(str2, " 1"));

// let str = "Hello World";

// str.concat("!"); // stringləri birləşdirir → "Hello World!"
// str.slice(0, 5); // hissə çıxarır, end daxil deyil → "Hello"
// str.substring(0, 5); // slice kimi, start>end olarsa dəyişir → "Hello"
// str.substr(0, 5); // start-dan length qədər götürür → "Hello"
// str.replace("World", "JS"); // ilk uyğunluğu dəyişdirir → "Hello JS"
// str.replaceAll("l", "x"); // bütün uyğunluğu dəyişdirir → "Hexxo Worxd"
// str.split(" "); // stringi array-ə çevirir → ["Hello","World"]
// str.trim(); // əvvəl/son boşluqları silir → "Hello World"
// str.includes("Hello"); // var/yox → true/false → true
// str.startsWith("He"); // başlanğıc yoxlayır → true
// str.endsWith("ld"); // son yoxlayır → true
// str.toUpperCase(); // böyük hərf → "HELLO WORLD"
// str.toLowerCase(); // kiçik hərf → "hello world"
// str.charAt(0); // index-dəki simvol → "H"
// str.charCodeAt(0); // simvolun ASCII/Unicode → 72

// let arr = [1, 2, 3, 4, 5];

// arr.push(6); // sonuna əlavə → [1,2,3,4,5,6]
// arr.pop(); // sondakı çıxarır → [1,2,3,4,5]
// arr.unshift(0); // əvvələ əlavə → [0,1,2,3,4,5]
// arr.shift(); // əvvəli çıxarır → [1,2,3,4,5]
// arr.indexOf(3); // elementin ilk index-i → 2
// arr.lastIndexOf(2); // elementin son index-i → 1
// arr.includes(4); // var/yox → true
// arr.concat([6, 7]); // array birləşdirir → [1,2,3,4,5,6,7]
// arr.join("-"); // array → string → "1-2-3-4-5"
// arr.slice(1, 4); // hissə çıxarır → [2,3,4]
// arr.splice(2, 1, "X", "Y"); // index 2-dən 1 sil, X,Y əlavə → [1,2,"X","Y",4,5]
// arr.reverse(); // array-i tərs çevir → [5,4,3,2,1]
// arr.sort((a, b) => a - b); // kiçikdən böyüyə sort → [1,2,3,4,5]
// arr.filter((x) => x > 2); // şərtə uyğun elementlər → [3,4,5]
// arr.map((x) => x * 2); // hər element üzərində əməliyyat → [2,4,6,8,10]
// arr.forEach((x) => console.log(x)); // hər element üzərində funksiya icra edir
// arr.find((x) => x > 3); // şərtə uyğun ilk element → 4
// arr.findIndex((x) => x > 3); // şərtə uyğun ilk index → 3
// arr.some((x) => x > 3); // ən az biri şərtə uyğundursa true → true
// arr.every((x) => x > 0); // hamısı şərtə uyğundursa true → true
// arr.reduce((a, b) => a + b, 0); // bütün elementləri birləşdirərək bir dəyər → 15
// arr.reduceRight((a, b) => a + b, 0); // sağdan sola → 15
// arr.fill(0, 1, 4); // index 1-3-ə 0 qoy → [1,0,0,0,5]
// arr.copyWithin(0, 3, 5); // index 3-4 kopyala, 0-dan başla → [0,5,0,0,5]

const a = { book: ["book"] };
console.log(a.book[0]);