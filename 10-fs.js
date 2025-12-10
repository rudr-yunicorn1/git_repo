const {readFileSync , writeFileSync}= require('fs');
// const fs =require('fs'); // different way of importing 

const first = readFileSync('./first.txt', 'utf8');

// here iam reading the file first.txt and reading it 
console.log(first)

// now iam gonaa right the file 
writeFileSync('./result_sync.txt',`hello this file is created to test a function ${first}`)
// now iam writing the files result sync with the use of fs module first we will mention the file location than we will give the data to enter in the file 