// streams 
// it is used to read and write sequentialy 
// there are 4 types of streams 
//1 writeable
//2 readble 
// duplex
//transform
// streams comes handy when we read or store data in avariable and as happen the data could be two big and can be to big 
// so handle that situation where the variable canot store it we will use stream 

// const {writeFile} = require('fs') 
// for(let i=0 ; i<1000 ;i ++){ // going to create a big file for stram 
//      writeFile('./result_sync.txt', `hello world ${i}\n`, { flag: 'a' }, (err) => {
//     if (err) {
//       console.log("Error writing file:", err);
//     }
//   });
// }
//created the big file now working on stream 

const {createReadStream}= require('fs') // stream is also a module function of file system 

const stream=createReadStream('./result_sync.txt',{
    highWaterMark:90000 }) // here we are creating the stream and storing the data into chuncks which reduce the presure 
// in above we can also mainTAIN THE buffer size with high water mark 
stream.on('data',(result)=>{ 
    console.log(result)
})
 // error event 
  stream.on('error',()=>{
    console.log(error)
  })
