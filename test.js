// const fs=require('fs');

// const path=require('path');
// const filaPath=path.join(__dirname,"file.txt");

// console.log("start");
// const data=fs.readFileSync("file.txt","utf-8");
// console.log(data);

// console.log("End");





///////////////////////// Asyncronous ///////////////
const fs=require('fs');

const path=require('path');
const filaPath=path.join(__dirname,"file.txt");

console.log("start");
fs.readFile("file.txt","utf-8",(err,data)=>{
    console.log(data)
});


console.log("End");