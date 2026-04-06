const express =require('express');
const route=require("./route/createCustomer")
const cors=require("cors");

const PORT=4000;
const app=express();
app.use(express.json());
app.use(cors());


app.use('/',route);

app.listen(PORT, ()=>{
    console.log("Server work on Port", PORT);
})