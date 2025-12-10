const {readFile , writeFile}= require('fs');
// const fs =require('fs'); // different way of importing  here we are using async function 

readFile('./first.txt','utf8', (err,result)=>{// here iam having the data of first file but by async process the differenc is simple of calling 
    if(err){
        console.log(err)
        return 
    }// here iam testing if the error comes it will never run and give an error print and return 
    const first=result;
    readFile('./first.txt','utf8', (err,result)=>{
        if(err){
        console.log(err)
        return 
    }
    const second=result;// after completion of both the reading function the fina l will be at the writing file 
    writeFile('./result_sync.txt',`here is the result  : ${first}`,(err,result)=>{
        if(err){
            console.log(err);
            result ;
        }
        console.log(result)
    })
    });
});
 // this whoel thing is used in async and now iam gonaa do it at home 



