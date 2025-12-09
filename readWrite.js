const fs = require("fs");

fs.writeFile("welcome.txt" ,"HELLO WORLD", (err)=>  
       err? console.log(err): console.log("filecreated succsseflly!"))
fs.readFile("welcome.txt","utf-8", (err,data)=>{
    err? console.log(err) : console(data);
});

