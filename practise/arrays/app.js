// // 1. Mutating (Array-i dəyişdirən) methodlar
// let arr = [1, 2, 3];

// // push() – sona əlavə edir
// arr.push(4); // [1,2,3,4]

// // pop() – sondan silir
// arr.pop(); // [1,2,3]

// // shift() – əvvəldən silir
// arr.shift(); // [2,3]

// // unshift() – əvvələ əlavə edir
// arr.unshift(1); // [1,2,3]

// // splice() – silir / əlavə edir / dəyişir
// arr.splice(1, 1, 99); // [1,99,3] → 1-ci indexdə 1 elementi silib 99 əlavə etdi

// // sort() – sıralayır
// let nums = [10, 2, 5];
// nums.sort((a, b) => a - b); // [2,5,10] → number compare function olmadan default string kimi sıralayır

// // reverse() – tərsinə çevirir
// nums.reverse(); // [10,5,2]

// // fill() – hamısını eyni dəyərə çevirir
// let fillArr = [1, 2, 3, 4];
// fillArr.fill(0); // [0,0,0,0]

// // copyWithin() – array daxilində kopyalayır
// let copyArr = [1, 2, 3, 4, 5];
// copyArr.copyWithin(0, 3); // [4,5,3,4,5] → start=3-dən target=0-a yazdı

// // ===============================
// // 2. Non-mutating (Array-i dəyişməyən) methodlar
// // ===============================
// let mapArr = [1, 2, 3];

// // map() – elementləri dəyişdirib yeni array yaradır
// let doubled = mapArr.map((n) => n * 2); // [2,4,6]

// // filter() – şərtə uyğun elementləri saxlayır


// // slice() – array-in müəyyən hissəsini kopyalayır
// let sliced = mapArr.slice(1, 3); // [2,3] → end index daxil deyil

// // concat() – array-ləri birləşdirir
// let combined = mapArr.concat([4, 5]); // [1,2,3,4,5]

// // flat() – nested array-i düzləşdirir
// let nested = [1, [2, 3], [4, [5]]];
// let flat1 = nested.flat(); // [1,2,3,4,[5]]
// let flat2 = nested.flat(2); // [1,2,3,4,5]

// // ===============================
// // 3. Boolean / yoxlama methodları
// // ===============================
// let boolArr = [1, 2, 3];

// // some() – heç olmasa biri uyğundur (OR)
// let hasMoreThan2 = boolArr.some((n) => n > 2); // true

// // every() – hamısı uyğundur (AND)
// let allEven = [2, 4, 6].every((n) => n % 2 === 0); // true

// // includes() – array-də element varmı?
// let fruits = ["apple", "banana"];
// let hasBanana = fruits.includes("banana"); // true

// // ===============================
// // 4. Element / index tapmaq
// // ===============================
// let findArr = [5, 12, 8, 130];

// // find() – ilk uyğun elementi tapır
// let firstLarge = findArr.find((n) => n > 10); // 12

// // findIndex() – ilk uyğun elementin index-i
// let firstLargeIdx = findArr.findIndex((n) => n > 10); // 1

// // indexOf() – elementin index-i
// let idx = [1, 2, 3].indexOf(2); // 1

// // lastIndexOf() – son görünüşün index-i
// let lastIdx = [1, 2, 1].lastIndexOf(1); // 2

// // ===============================
// // 5. Reduce / yığma methodları
// // ===============================
// let reduceArr = [1, 2, 3, 4];

// // reduce() – array-i bir nəticəyə yığır
// let sum = reduceArr.reduce((total, n) => total + n, 0); // 10

// // reduceRight() – sağdan sola yığır
// let diff = reduceArr.reduceRight((total, n) => total - n, 0); // -10

// // ===============================
// // 6. Loop / iteration
// // ===============================
// let loopArr = [1, 2, 3];

// // forEach() – array-i gəz, return etmir
// loopArr.forEach((n) => console.log(n * 2)); // 2,4,6

// // entries() – [index,value] verir
// for (let [i, v] of loopArr.entries()) {
//   console.log(i, v); // 0 1, 1 2, 2 3
// }

// // keys() – index-ləri verir
// for (let i of loopArr.keys()) console.log(i); // 0,1,2

// // values() – elementləri verir
// for (let v of loopArr.values()) console.log(v); // 1,2,3

// // ===============================
// // 7. String / birləşdirmə
// // ===============================
// let strArr = ["a", "b", "c"];

// // join() – array-i string-ə çevirir
// let joined = strArr.join(","); // "a,b,c"

// // toString() – array-i string-ə çevirir
// let str = strArr.toString(); // "a,b,c"

// // ===============================
// // 8. Static Array methodları
// // ===============================
// Array.isArray([1, 2]); // true
// Array.from("abc"); // ["a","b","c"]
// Array.of(1, 2, 3); // [1,2,3]

// const numbers = [2, 4, 5, 10]
// function findNumbers(a) {
//     return a > 5;

// }
// console.log(numbers.every(findNumbers));

//  1) every(). methodu callback  funksiya teleb edir netice true false olmaliir.  return olmalidir

// numbers.fill("salam")
// console.log(numbers); // 2. fill methodu array daxilindeki butun values-i deyiserek yerine qeyd etdiyimiz value-ni elave edir.

// numbers(1).fill( "salam");
// console.log(numbers);
// // const newNumber = new Array(5).fill(3);
// // console.log(newNumber);

// //2/ push() sona elave edir
// const newNumbers = [2, 4, 5, 6, 7, 8];
// newNumbers.push("yeni");
// console.log(newNumbers);

// //pop() sondan silir
// const newNumbers = [2, 4, 5, 6, 7, 8];
// newNumbers.pop()
//  console.log(newNumbers);

// //shift() evvelden silir
//  const newNumbers = [2, 4, 5, 6, 7, 8];
// newNumbers.shift();
// console.log(newNumbers);

// //unshift() evvele elave edir
//  const newNumbers = [2, 4, 5, 6, 7, 8];
// newNumbers.unshift(10);
// console.log(newNumbers);

// //splice() arraya element elave edir deyisir silir splice(startIndex(hardan baslasin0), deleteCount(necesini silsin) , item1,item2 ve s.)
//  const newNumbers = [2, 4, 5, 6, 7, 8];
// newNumbers.splice(1, 2);
// console.log(newNumbers);
// newNumbers.splice(1, 0,20,30);
// console.log(newNumbers);

//sort() elifba siraii ile siralayr
// reverse() terine cevirir

// const nums = [1, 2, 3];

// nums.forEach((n) => {
//   console.log(n * 2);
// }); //array qaytarmr
// const result = nums.forEach(n => n * 2);
// console.log(result);
// // undefined ❌

// const nums = [1, 2, 3];

// const doubled = nums.map(n => n * 2);

// console.log(doubled);
// // [2, 4, 6]

// const nums = [1, 2, 3, 4];

// const part = nums.slice(1, 3); // (1den basla 3e qeder davam et(3 daxil olmamaq serti ile)

// console.log(part);
// // [2, 3]

// console.log(nums);
// // [1, 2, 3, 4]
//find() ilk uygun qiymeti tapir


// let filtered = mapArr.filter((n) => n > 1); // [2,3]
const nums2 = [1, 2, 3, 5, 6, 7];
function findNums(a) {
  return a > 5;
}
console.log(nums2.filter(findNums));
