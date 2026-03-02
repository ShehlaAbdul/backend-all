// 1) function declaration Hoisting var → yuxarıdan da çağırıla bilər
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("Şəhla")); // Hello, Şəhla!
//////
// 2) Function Expression (Dəyəri dəyişənə verilir)  Hoisting yoxdur → çağırmaq üçün öncə yazmaq lazımdır
const multiply = function(a, b) {
    return a * b;
};
console.log(multiply(2, 3)); // 6
/////
//3) Arrow function
const add = (a,b) => a+b;
console.log(add(5, 7)); // 12
/////
//4) Anonymous Function (Adı olmayan funksiya, əsasən event-lərdə istifadə olunur)
setTimeout(function() {
    console.log("Hello after 2 seconds");
}, 2000);
//5) Higher-Order Functions (Callback funksiyalar)
function greetUser(name, callback) {
    console.log(`Hello, ${name}`);
    callback();
}
greetUser("Şəhla", () => console.log("Callback işləyir!"));




// Hello, Şəhla
// Callback işləyir!
///////
// Məntiq: Funksiya daxilində funksiya qaytarır → closure yaranır
// Returning Functions (Closure)
function outer(x) {
    return function(y) {
        return x+y;
    }
}
const add5 = outer(5);
console.log(add5(3)); // 8


//Function with object as parameter
function printUser({name, age}) {
    console.log(`Name: ${name}, Age: ${age}`);
}

printUser({name: "Şəhla", age: 20});
// Name: Şəhla, Age: 20
//Immediately Invoked Function Expression (IIFE)
(function() {
    console.log("Bu dərhal işləyir!");
})();


//Rest Parameter (Qalan bütün arqumentləri array şəklində tutur)
function sumAll(...numbers) {
    return numbers.reduce((a,b)=>a+b,0);
}

console.log(sumAll(1, 2, 3, 4)); // 10