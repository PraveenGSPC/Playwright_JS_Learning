console.log('first');
console.log('second');
console.log('third');

function greet(){
    console.log('Hello ');
}
console.log('Before calling greet function');
greet();
console.log('After calling greet function');

console.log('Before timeout');
setTimeout(() =>{
    console.log("Inside timeout");
}, 1000);
console.log('After timeout');

console.log(typeof NaN);
console.log(typeof  null);
console.log(Number(null));




