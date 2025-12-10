const http= require('http');// importing http for 
const server = http.createServer((req,res)=>{// here we are creating the server for the http 
// res.write("welcome to our home page ")// here by using the res we are giving the response when we run the server 
// res.end() // also ended the res

if (req.url===('/')){
    res.end('Welcome to the home page')
}
if(req.url===('/about')){
    res.end('here is our short history')
}
res.end(`
    <h1>!Oops</h1>
    <p>it seems we cant find the page</p>
    <a href="/">back home </a>
    `)
})

server.listen(5000) //runing the web server at 5000 // to find it we need to google the 5000 server 

// now trying another methord 

// now after using all the module from our own to builtin we have npm module which gives us an adge 
// there are some known pakages like a pakage and modules and dependencies all three can be choosed interchangebly 
 // for pakages visit npm .js.come