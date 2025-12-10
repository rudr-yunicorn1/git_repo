// const amount =12
// if (amount>10){
//     console.log("hey this is big amonut")
// }
// else{
//     console.log("his amount is small")

// }
// console.log("hey this is may first node app ")
// // using set interval 


// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename); 

// console.log(__dirname)
// setInterval(()=>{ // set interval work as timer to execute the function what ever given 
//     console.log("hello")

// },1000)
/////////////////////////////////////////////////////////////////////////////////////////////////??????????????????????????????????


const name = require ('./4-names');//here iam importing all the things which exported form the file 4-names 
// keep in mind always use ./
// console.log(name);
const sayHi = require('./5-func');

const data = require('./6-alternativ-flow'); 
// here the data which is imported from the file of 6 it have an items list as well as the object with the name of single person 

require('./7-mind_graned') // here you can asume that we are just calling the file to execut nothing more 
// console.log(data)
// sayHi("rudresh")
// sayHi(name.peter)
// sayHi(name.jhon)