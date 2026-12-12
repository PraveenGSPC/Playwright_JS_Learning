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

// Prime Number
function isPrimeOrNot(number){
    if(number <= 1){
        return 1;
    }
    for(let i = 2; i <= Math.sqrt(number);i++){
        if(number % i === 0){
            return false;
        }
    }
    return true;
}
console.log('Checking Prime Number Program');
console.log(isPrimeOrNot(1));
console.log(isPrimeOrNot(17));
// Print even numbers 

function evenNumbers(){
    for(let i = 2; i <= 50; i+=2){
        console.log(i);
    }
}
console.log('Even Numbers from 1 to 50:');
evenNumbers();

// Multiplication table accepts a number and print from 1 to 10
function multiply(number){
    for(let i = 1; i <= 10; i++){
        //console.log(i * number);
        console.log(`${i} * ${number} = ${i * number}`);
    }
}
console.log('Multiplication Program');
multiply(10);

// factorial number
function factorial(number){
    if(!Number.isSafeInteger(number) || number < 0){
        return undefined;
    }
    if(number === 0 || number === 1){
          return 1;
    }
    let result = 1;
    for(let i = 2; i <= number; i++){
        result = result * i;
    }
      return result;
}
console.log('Factorial Program');
console.log(factorial(0));
console.log(factorial(1));
console.log(factorial(5));

// count digits in the given number
function countDigits(number){
    if(!Number.isSafeInteger(number)){
        return undefined;
    }
    number = Math.abs(number);

    // zero has one digit
    if(number === 0){
        return 1;
    }
    let count = 0;
    while( number > 0){
        number = Math.floor(number/10);
        count++;
    }
    return count;
}
console.log('count digits');
console.log(countDigits(123987));
console.log(countDigits(0));
console.log(countDigits(100));

// stop the loop at specific number
// print 1 to 20, stop the loop at 10
function loopGenerate(){
    for(let i = 1; i <= 20; i++){
        
        console.log(i);
        if(i === 10){
            break;
        }
    }
}
console.log('Generate 1 to 20 and break at 10');
loopGenerate();

// skip even numbers, print numbers from 1 tp 20,
// skip all even numbers , using the continue statement

function skipEvenNumbers(){
    for(let i = 1; i <= 20; i++){
        if(i %2===0){
            continue;
        }
        console.log(i);
    }
}
console.log('Skip Even Numbers');
skipEvenNumbers();

//Print a 5 × 5 Star Pattern
//Write a JavaScript program using nested loops to print a square containing 5 rows and 5 columns of stars.

function fiveStarPattern(){
    for(let i = 1; i <= 5; i++){
        let row = "";
        for(let j= 1; j <= 5; j++){
            row+=  '*';
        }
        console.log(row);
    }
}
console.log('Five star pattern');
fiveStarPattern();

// Decreasing Star Pattern
//Problem Statement:
//Write a JavaScript program using nested loops to print the following pattern:

function fiveStarDecreasePattern(){
    for(let i = 5; i >= 1; i--){
        let row = "";
        for(let j = 1; j <= i; j++){
            row+='*';
        }
        console.log(row);
    }
}
console.log('Five Star decreasing pattern');
fiveStarDecreasePattern();

