const product1 = [
    'bread',
    'water',
    'oil'
];//10;

const product2 = [
    'onion', 'milk', 'egg'
]; //20
const product3 = [
    'meat', 'cola', 'fruit', 'fish'
];//40

const product4 = [...product1, ...product2];//70
const product5 =[...product2, ...product3];//120
let hours = 30;
let money = 3 * hours;
console.log("money-"+ money);

if (money <= 10) {
  console.log(product1);
} else if (money > 10 && money <= 20) {
  console.log(product2);
} else if (money > 20 && money <= 40) {
  console.log(product3);
} else if (money > 40 && money <= 70) {
  console.log(product4);
} else if (money > 70 && money <= 120) {
  console.log(product5);
} else {
    console.log("money money money");
}
