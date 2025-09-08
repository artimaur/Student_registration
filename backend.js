const database=require("mysql2");

const db = database.createPool({
  host: "localhost",
  user: "root",
  password: "",      
  database: "students_reg" 
});
module.exports=db;