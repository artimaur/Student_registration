const connection = require("./backend");
const jwt = require("jsonwebtoken");

const profile = (req, res) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader)
        return res.status(401).send("token required");
    const token = authHeader.split(" ")[1];
    jwt.verify(token, "mysecretkey", (err, decoded) => {
        if (err) return res.status(403).send("invalid or expired token");
    connection.query("select id,name,email,course from students where id=?", [decoded.id], (error, results) => {
        if (error) return res.status(500).send(error.message);
        if (results.length === 0) return res.status(404).send("student not found");
        res.json({
            message: "student profile fetched sucessfully", student: results[0],

        });
    });

});
};
module.exports ={profile};