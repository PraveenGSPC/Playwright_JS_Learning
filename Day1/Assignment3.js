// Type Coercion  in JavaScript
 // Problem 1
let price = "500", quantity = "3";
let totalPrice = Number(price) * Number(quantity);
console.log("Total Price is: ", totalPrice);

// Problem 2
let price_ui = "1000", tax = "200";
let finalPrice = Number(price_ui) + Number(tax);
console.log("Final Price is: ", finalPrice);
// Problem 3
let actual = "100", expected = 20;
console.log("Output of actual + expected is: ", actual + expected); // 10020
// Problem 4: understand coercion
let actual1 = "100", expected1 = 20;
console.log("Output of actual1 - expected1 is: ", actual1 - expected1);
// problem 5:
 let actualPrice = "100", expectedPrice = 100;
 console.log("Output of actualPrice === expectedPrice is: ", actualPrice === expectedPrice);
 console.log("Output of acutalprice == expectedPrice", actualPrice == expectedPrice);
//problem 6
let actualPrice1 = "500", expectedPrice1 = 500;
console.log("Output :", actualPrice1 == expectedPrice1);
// problem 7
let timeOut = "30000";
console.log("Conversion", Number(timeOut));
console.log("data type of timeOut is: ", typeof timeOut);
// problem 8
let orderId = 12345;
console.log("conversion to string:", `ORDER-${String(orderId)}`);
// problem 9
let status = "true";
let actua = status === "true";
console.log("Output of status === 'true' is: ", actua); 
console.log(typeof actua);

// Problem 10
let qty = "5";
// expected output is 5, 
console.log("Expected output is :", Number(qty));

// Problem 11
let price1 ="799", quantity1 = "2", discount = "100";
let result = (price1 * quantity1) - discount;
console.log("Result is: ", result);

// Conditional Statements
// Problem 1:
// to check whether the number is even or odd
//let num = 10;
let num = 11;
if(num %2===0){
    console.log("Number is even");
}else{
    console.log("Number is odd");
}

// Assignment 2:
// Problem 2
// will use switch case to check the day of the week
let day = 3;
switch(day){
    case 1: console.log('Today is Monday');
    break;
    case 2: console.log('Today is Tuesday');
    break;
    case 3: console.log('Today is Wednesday');
    break;
    case 4: console.log('Today is Thursday');
    break;
    case 5: console.log('Today is Friday');
    break;
    case 6: console.log('Today is Saturday');
    break;
    case 7: console.log('Today is Sunday');
    break;
    default: console.log('Invalid day');        
}



