const express=require("express");
//const password=require("bcryptjs");
const app=express();
app.use(express.json());


const {addData}=require("./middle");
const{loginstudent}=require("./login");
const{profile}=require("./profile")

app.post("/addstudents",addData);
app.post("/login",loginstudent);
app.get("/profile",profile);

const port=3000;
app.listen(port,()=>{
console.log("app is listening on port 3000")
});