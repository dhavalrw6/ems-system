import express from "express";
import 'dotenv/config';

const port = 8081;
const app = express();


app.listen(port,(err)=>{
    if(err){
        console.log(err);
        return;
    }

    console.log("server started");
    console.log(`http://localhost:${port}`);
    
})