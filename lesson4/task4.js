let milkPerDay = 3; 
let pricePerLiter = 3; 
let priceForCow = 300;
let allDays = 200; 
let farmPrice = 27000;

function totalCows() {
  let cow = 1;
  let totalMoney = 0;
  let totalMilk = 0;

  for (let day = 1; day <= allDays; day++) {
    let dailyMilk = cow * milkPerDay;
    let dailySale = dailyMilk * pricePerLiter; 
    totalMilk += dailyMilk;
    totalMoney += dailySale;

    // hər 300 manata yeni inəy
    while (totalMoney >= priceForCow) {
      cow++;
      totalMoney -= priceForCow;
      }
      
    }

     let totalMilkValue = totalMilk * pricePerLiter;
   let buyFarm = totalMilkValue >= farmPrice;

   return {
     cowCount: cow,
     totalMoney,
     totalMilk,
     totalMilkValue,
     buyFarm,
   };
}

const result = totalCows();
console.log("İnək sayı:", result.cowCount);
console.log("Toplanmış pul:", result.totalMoney);
console.log("Toplanmış süd:", result.totalMilk, "litr");
console.log("Südün dəyəri:", result.totalMilkValue, "AZN");

if (result.buyFarm) {
  console.log("Ferma ala bilərsen");
} else {
  console.log("pul çatmır.");
}