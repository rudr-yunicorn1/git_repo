// we can install the pakages from npm in two ways 
//1 local dependency- to install for local-- project npm i<pakage name>
//2. its globlaly like any project can use it npm -g <globaly>

// now we onli misisng pakage json --mainifezt
// we use npm init for step by step procrss 
// and npm init -y for everything default 
// now after installing it we have npm dependenci 
// we are installing the lodash for the first pakage 
// now after installing the loadsh localy we have all the dependancy in node module 
// we are also installing the bootstrap but not gonna use it 

// now going to use modules and dependency we intalled
// for this type we always have to install first the module 

const _=require('lodash');

const items =[1,[2,[3,[4]]]]
const new_item= _.flattenDeep(items) // now we are using the lodash module function of flatendeep to flaten the array 
// here we are using " _ " as lodash importer 
console.log(new_item)

// now we creates the repo at git than first used the git ignore .gitignore than ut the node module in it 
// than i used the following command one by one git init , git add . , git commit , git remote add origin <url>,git branch -M main and git push -u origin main
// after assinging the file to git repo now after cloning when you need to run that same project now the probleam will aries that how to git ignore file will install 
// so here npm comes in handy beacuse we have the pakage json which help us to re intall all the pakages by just 
// using npm install now by thi all the dependenci will intall 

// we will make a script to perform some task 
// we are also using the nodemon with dev in script to run 
// to use the script i need to run the npm dev or npm start
console.log("hello world");
// after runging the nodemon by npm run dev this will run my script the given one in the pakage json 
// the nodemon will aoutometicaly run again and agin own its own 


// now gonna install the global varaiable 
// installing the nodemon in terminal 
// most of the time the global pakages make probleams so try to avoid tham 
// most of the time verson creates the probleam 