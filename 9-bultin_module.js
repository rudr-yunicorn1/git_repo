const { log } = require('console');
const { builtinModules } = require('module');
// const os = require('os'); // we are importing the builtin module 

// const user=os.userInfo();// here iam using the bultin os module 
// console.log(user)
// //methord return the system value

// console.log(`the system up time is ${os.uptime()} seconds`) // this will remain the uptime with os module

// const current={
//     name:os.type(),
//     release:os.release(),
//     totalmem:os.totalmem(),
//     freemem:os.freemem(),

// }// here iam using 4 module function 
// console.log(current);


const path= require('path');
console.log(path.sep);

// we use this to know the file path ""
 const file_path=path.join('/content','subfolder','test.txt')

 console.log(file_path) // now we have the path of filepath

