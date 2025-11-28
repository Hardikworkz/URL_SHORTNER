const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const app = require("./src/app.js");

mongoose.connect(process.env.MONGO_URI)
.then(()=> {
    console.log("Database Connected");
    
    app.listen(process.env.PORT, ()=> {
        console.log(`Listening on PORT: ${process.env.PORT}`);
        
    })
})
.catch((err) =>{
  console.log("error in connecting database");
  
})