let flouraweight =500;
let sugarweight =200;
let totalweight = flouraweight + sugarweight
console.log(totalweight + "grams");

totalweight  /=3
totalweight %=3
let remainder = totalweight /=3
console.log(totalweight + "grams");
let grams =remainder %3
let initialbalance = 1000;
let deposit = 500;
let balance = initialbalance + deposit;
console.log(initialbalance );
initialbalance -=150;
console.log(initialbalance );

let cartTotal =101;
let ispremiumMember = false;
let hasDiscountCode = true;
let isfraudulent = false;
if (cartTotal >100 &&(ispremiumMember || hasDiscountCode) && !isfraudulent){
    console.log("you are eligible for free shipping");
} else {
    console.log("you are not eligible for free shipping");
}


