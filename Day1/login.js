let enteredUsername = 'admin@emalil.com';// 'Priyanka'; 
let enteredPassword = 'admin@123';//'Nigade';

const correctusername = "admin@emalil.com";
const correctPassword = "admin@123"; 

if(enteredUsername ===correctusername && enteredPassword === correctPassword){
    console.log("Login Successful");
}else{
    console.log("Invalid Credentials");
}
// Scenario 1
// enteredUsername = 'Priyanka', enteredPassword= 'Nigade'
// output: Invalid Credentials
// Scenario 2
// enteredUsername ='admin@email.com', enteredPassword = 'admin@123'
// output: Valid Credentials

