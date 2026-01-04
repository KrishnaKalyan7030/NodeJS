// // require brings whaterver node module infrastructure has to give
// //fs is file system

// const fs=require("fs");
// fs.readFile("file.txt","utf8",(err,data)=>{
//     if(err){
//         console.log("Error Handling "+ err);
//         return;
//     }
// console.log("Data: ",data)
// })
// console.log("run this first")


/////////////////////////////////////////////////////////

// console.log(global) ***
// console.log(__dirname);
// console.log(__filename)
// console.log(process.pid);


// ////////////////////////////////////
const fs=require("fs");
console.log("start");

const data=fs.readFileSync("file.txt",'utf-8',(err,data)=>{
   if(err){
    console.log("Error...");
    return ;
   }
    console.log("No error as of now.")

});

// console.log("end");










