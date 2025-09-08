const connection=require("./backend");
const bcrypt=require("bcryptjs");

async function addData(req,res){
  const data=req.body;
console.log(req.body);

 if (!Array.isArray(data)) {
 return res.status(400).send("Input must be an array of students.");
  }

  try {
    const values = await Promise.all(
      data.map(async (st) => {
        const hashedPassword = await bcrypt.hash(st.password, 10);
        return [st.id, st.name, st.email, st.course, hashedPassword];
      })
    );



   // const values = data.map(st => [st.id,st.name, st.email, st.course,st.password]);
   connection.query("insert into students(id ,name,email,course,password)values ?",[values],(error,result)=>{
     if(error)return res.status(500).send(error.message);
    res.send(`${result.affectedRows} students data inserted successfully! with hash password`);
});
 } catch(err) {
     res.status(500).send("Error hashing passwords: " + err.message);
  }
}

module.exports={addData,connection};