
const arr = [10, 20, 30, 40, 50];

let sum = 0;
// for(let i = 0; i < arr.length;i++){
//     sum+= arr[i];
// }
for(const num of arr){
    sum+= num;
}
console.log(sum);
