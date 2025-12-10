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