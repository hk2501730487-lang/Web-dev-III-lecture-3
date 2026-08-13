const os=require('os');
const path=require('path');
const fs=require('fs');

// console.log(os.platform())
// console.log(os.arch())
// console.log(os.cpus().length)
// console.log(os.homedir())
// console.log(os.totalmem()/(1024*1024*1024) + " GB")
// console.log(os.freemem()/(1024*1024*1024) + " GB")

// const filepath=path.resolve(__dirname, "core_modules.js");
// console.log(__dirname);

// const filepath=path.join("OP", "Lecture 5", "core_modules.js");
// console.log(filepath);

// const file="OP/Lecture 5/core_modules.js";
// console.log(path.basename(file)); //filename
// console.log(path.dirname(file)); //OP/Lecture 5
// console.log(path.extname(file)); //.js

//console.log("A")
// const data=fs.readFileSync("1.txt", "utf-8"); //syncronous
// console.log(data);
//console.log("B")

console.log("A")
fs.readFile("1.txt", "utf-8", (err, data)=>{     //asyncronous
    if(err){
        console.log(err);
    } else {
        console.log(data);
    }
});
console.log("B")