// Employee Management System
const employeeNames = ['Rahul', 'Priya', 'Amit'];
// add sneha
employeeNames.push('Sneha');
console.log(employeeNames);
// remove the last name
employeeNames.pop();
console.log(employeeNames);
employeeNames.unshift('Manager');
console.log(employeeNames);
employeeNames.shift();
console.log(employeeNames);

// Shopping Cart Application
const productsCart = ['Mobile', 'Laptop', 'Mouse'];
productsCart.push('Keyboard');
productsCart.reverse();
console.log(productsCart);
const cart = productsCart.join(' | ');
console.log(cart);

// Browser Tab Automation
const browserTab = ['Google', 'YouTube', 'ChatGPT'];
browserTab.pop();
browserTab.unshift('GitHub');
console.log(browserTab);
const reverseOrder = browserTab.reverse();
console.log(reverseOrder);

// Food Delivery Orders
const foodDelivery = ['Pizza','Burger','Pasta'];
foodDelivery.push('Sandwich');
console.log(foodDelivery);
foodDelivery.shift();
const order = foodDelivery.join(',');
console.log(order);

// Student Assignment System
const students = ['Ankit','Riya','Karan'];
students.unshift('Neha');
console.log(students);
students.pop();
console.log(students);
// separate copy
let copy = [...students];
console.log('copy of original array: ',copy);

// QA Test case
const qaTestCase = ['LoginTest','PaymentTest', 'SearchTest'];
const copyOf = [...qaTestCase];
console.log(qaTestCase[0],qaTestCase[1]);
const reverseOrderQa = qaTestCase.reverse();
console.log(reverseOrderQa);

// Movie recommended app
const storesRecommended = ['Inception', 'Avatar', 'Titanic'];
storesRecommended.push('Interstellar');
console.log(storesRecommended);
storesRecommended[2] ='Jawan';
const moviesList = storesRecommended.join('-');
console.log(moviesList);

// Product Inventory Management
const productInventory = ['Mobile', 'Laptop', 'Tablet', 'Camera'];
productInventory.splice(2, 1);
console.log(productInventory);
productInventory.splice(2, 1, 'Smart Watch');
console.log(productInventory);

// online Course platform
const enrolledCourses = ['JavaScript','Playwright','Cypress'];
enrolledCourses.shift();
console.log(enrolledCourses);
enrolledCourses.unshift('TypeScript');
console.log(enrolledCourses[0], enrolledCourses[1]);

// Music Playlist app
const favouriteSongs = ['Song1', 'Song2', 'Song3'];
favouriteSongs.reverse();
console.log(favouriteSongs);
favouriteSongs.pop();
favouriteSongs.unshift('New Song');
const playList = favouriteSongs.join(" | ");
console.log(playList);

// Bug Tracking System
const bugs = ['Bug101', 'Bug102', 'Bug103'];
bugs.push('Bug104');
console.log(bugs);
bugs.slice(1,1);
console.log(bugs);
const copyBugs = [...bugs];

// Daily Tasks Planner
const tasksPlanner = ['Wake Up', 'Exercise', 'Study'];
tasksPlanner.push('Meeting');
console.log(tasksPlanner);
tasksPlanner.shift();
const reverseList = tasksPlanner.reverse();
console.log(reverseList);
const list = tasksPlanner.join('->');
console.log(list);

// mobile contacts list
const contactNames = ['Ram', 'Shyam', 'Mohan'];
console.log(contactNames);
contactNames.unshift('Sita');
console.log(contactNames);
contactNames.pop();
console.log(contactNames[0], contactNames[1]);

// Sports Team Selection
const players = ['Virat', 'Rohit', 'Gill'];
console.log(players);
players.push('Hardik');
console.log(players);
players[2] = 'KL Rahul';
console.log(players);
const reversePlayersList = players.reverse();
console.log(reversePlayersList);

// Real-Time Framework Scenario
const failedTestNames = ['LoginFail','CheckoutFail', 'SearchFail'];
console.log(failedTestNames);
failedTestNames.push('ProfileFail');
console.log(failedTestNames);
failedTestNames.shift();
const failedTestCopy = [...failedTestNames];
console.log(failedTestCopy);
console.log(failedTestNames[0],failedTestNames[1]);
failedTestCopy[1] = 'PaymentFail';
console.log(failedTestNames);
const commaSeparateString = failedTestCopy.join(",");
console.log(commaSeparateString);





































