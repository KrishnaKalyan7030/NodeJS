const fs=require('fs');
const { findPackageJSON } = require('module');
const filePath='./tasks.json';

const loadTasks=()=>{
    try{
        const dataBuffer=fs.readFileSync(filePath);
        const dataJSON=dataBuffer.toString('utf-8');
        return JSON.parse(dataJSON);
    }
    catch(error){
        return [];

    }
};
const listTasks=()=>{
    const tasks=loadTasks();
    tasks.forEach((task,index) => {
        console.log(`${index+1}- ${task.task}`)
        
    });
}
const saveTasks=(tasks)=>{
    const dataJSON=JSON.stringify(tasks);
    fs.writeFileSync(filePath,dataJSON);
};   

const addTask=(task)=>{
       const tasks=loadTasks();
       tasks.push({task});
       saveTasks(tasks);
       console.log("Task added ",task);
};
const removeTask=(task)=>{
    const tasks=loadTasks();
    const filteredTasks=tasks.filter(t=>t.task!=task);//creates a new array and put task which are not same as I was searching for.
    console.log(filteredTasks);
    if(tasks.length=== filteredTasks.length){
        console.log("Task not found.");
    }
    else{
        saveTasks(filteredTasks);
        console.log("Task removed",task)
    }
};

const comment=process.argv[2];
const argument=process.argv[3];

if(comment==='add'){
    addTask(argument);
}
else if(comment==='list'){
    listTasks();
}
else if(comment ==='remove'){
    removeTask(argument);
}
else{
    console.log("Command not found!");
}