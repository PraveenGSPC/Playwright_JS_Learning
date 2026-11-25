
console.log(1 + "2" + 3); // 123
console.log(1 + 2 + "3"); //33
console.log("5" * true); // 5
console.log(10 > 5 > 1); // false
let a = 2;
    let b = a++ + ++a; // a++ post increment, ++a pre increment : a++ = 3, ++a= 4, output 2 + 4
    console.log(a, b);

    let ax = 3;
console.log(ax++ + ax++ + ++ax); // 3+4+6 =13

console.log(5 * 2 == "10"); // true

let x = 1;
let y = ++x + x++ + x;  // 2 + 2 + 3 = 7
console.log(x, y);

console.log(10 > 5 && 20 < 30);

console.log(null || undefined || "Playwright");