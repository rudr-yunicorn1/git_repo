// event loop 
//event loop is what allows node.js to perform non_blocking I/O operation - despite the fact is java script is sinle thread 
//by offering the opration to the system kernal whenever possible 
// its simply let us used the async operation in sync or single thread einviorment
// its help to perform the tasl latter which are tie consuming and cause the systme to slow down so it helps to executes thoes task first which will execute imideatly 

// making the event loop explanation code 
// const { readFile } =require('fs');

// console.log("started the first task ");

// readFile('./first.txt','utf8',(err,result)=>{
//     if (err){
//         console.log(err)
//         return 
//     }
//     console.log(result)
//     console.log("completed the task")
// })

// console.log("starting the next task ")

//output 
// started the first task 
// starting the next task 
// hello this the first task file
// completed the task

//now above you can see the task which are without any wait are printed first.
// than fater that the input or read function called this happen because the event loop execute the time consuming or input out operation as the last 


// console.log("task started")
// setTimeout(()=>{
//     console.log("task is compled")
// },0);
// console.log("next")
// there is one more function "setInterval" it does that it will print the name again and agian in the given time interval until the function is stoped 


// doing one omer operation with http server 

// const http=require('http')
// const server=http.createServer((req,res)=>{// here this will call everytime the function or asyn function running every time the page reload it will help us to determin the function is running 
//     console.log("request accepted") // this will  return in our terminal 
//     res.end("hello world")// this will be return on home page as a response 
// })
// server.listen(5000,()=>{
//     console.log('server is listning at port 5000') // this will execute one time and call the server at 5000 and keep on till the server is not closed 
// })




const http=require('http')
const server=http.createServer((req,res)=>{
    if(req.url===('/')){
        res.end("home page")
    }
    if(req.url===('/about')){
        // blocking code 
        for ( let i=0;i<1000;i++){
            for(let j =0 ; j < 1000 ; j ++){
                console.log(`${i} - ${j} `)
            }
        }
    }
    else{
        res.end("error page")
    }
})
server.listen(5000,()=>{
    console.log('server is listning at port 5000') 
})

// above iam runing a function in which creating a server
// here the request of about page will create a blocking code which can cause probleam beacuse if that page is called than it will bock outer api also untill its completed thas why we use asyncronus operation 

