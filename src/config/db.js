const mongoose = require('mongoose');



function connectDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("DB connected to server");
        
    })
    .catch((err)=>{
            console.log("DataBase Connection Faild");
            process.exit(1);
    })
}

module.exports=connectDB;