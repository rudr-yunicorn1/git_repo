// geting familear with readfile async function 

const {readFile}=require('fs') // importing 
// const util=require('util');
// const readFilepPromise=util.promisify(readFile)
const get_path=(path)=>{   // created a arrow function for data 
    return new Promise((resolve,reject)=>{  // crrsted a promise making it assyncronise , 
        readFile(path,'utf8',(err,result)=>{ // using readfile to read fie which is ascyncronise
            if(err){
                reject(err)
            }
            else{
                resolve(result)
            }
        })
    })
}
// get_path('/first.txt') // here calling the function of get txt 
// .then(result=>console.log(res)) // wating for the response or result 
// .catch(err=>console.log(err))// if any error comes it will show the error

const start=async()=>{
    try{
    const first=await get_path('/first.txt');
    console.log("first")
    }
    catch(error){
        console.log(error);

        
    }
}
start()