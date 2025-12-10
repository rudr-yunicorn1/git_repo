// event info  or Event in node js 
// the event are thoes which create any type off movemnet or work like clicke hover or slide 

const EventEmitter=require ('events'); // here importing the event 

const coustomEmitter =new EventEmitter() //creating the new event in coustome event

coustomEmitter.on('response',(name,id)=>{  // this event will be trigerd if it have the info of name and age 
    console.log(`data reciver  ${name}  ${id}`)
})

coustomEmitter.on('response',()=>{ // here if the new event is called than the response will take place and also it will follow the function execution 
    console.log(`data reciver `) //  herre the event without any value in callback functon will be called 
})


coustomEmitter.emit(`response`) // here we are trigering the error 

coustomEmitter.emit(`response`,`jhon`,22) // trigering the callback also  
 // this proofs that multiple event can be called 

 //output
//  data reciver  undefined  undefined
// data reciver 
// data reciver  jhon  22
// data reciver

// above you can see that iam  using event so whwn the program will execute the event will execute on the first time 
// and aslo whwn we emit it will run the functon 