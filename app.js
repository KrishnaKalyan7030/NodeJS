// console.log(process.argv)
// PS C:\Users\kasac\OneDrive\Desktop\WebDevPro\NODEJS> node app.js hello 10
// [
//   'C:\\Program Files\\nodejs\\node.exe',
//   'C:\\Users\\kasac\\OneDrive\\Desktop\\WebDevPro\\NODEJS\\app.js',
//   'hello',
//   '10'
// ]


// ++++++++++++++++++++++++++++++++++++++++++++
// const a=Number(process.argv[2])
// const b=Number(process.argv[3])
// console.log("sum",a+b);
// console.log(process.argv)

// ++++++++++++++++++++++++++++++++++++++++++++++++++
// const name=process.argv[2]+" "+process.argv[3]+" "+process.argv[4]
// console.log(`Hello,${name} Welcome to Nanded!`)
// console.log(process.argv)


//+++++++++++++++++++++++++++++++++++++++++++++++++
const operator=process.argv[2]
const num1=Number(process.argv[3]) //You should not use parseINt because it gives only int not decimal 
const num2= Number(process.argv[4])
if(operator==='+'){
    console.log("Sum:",num1+num2)
}
else if(operator==='-'){
    console.log("Sub:",num1-num2);
}
else if(operator=== '*'){
    console.log("Mul:",num1*num2);

}
else if(operator==='/'){
    if(num2!=0){
        console.log("Div:",num1/num2);
    }
    else{
        console.log("Num2 cant be Zero!");
    }
}
else{
    console.log("Enter valid operator!!!")
}
console.log(process.argv)