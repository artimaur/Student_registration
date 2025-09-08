const jwt = require("jsonwebtoken");
const connection = require("./backend");
const bcrypt = require("bcryptjs");

const loginstudent = ((req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).send("email and password are required");
    }
    connection.query("select * from students where email=?", [email], async (err, results) => {
        if (err) res.status(500).status(err.message);

        if (results.length === 0) {
            return res.status(401).send("invalid email or password");
        }
        const student = results[0];
        const isMatch = await bcrypt.compare(password, student.password);
        if (!isMatch) {
            return res.status(401).send("invalid email or password");
        }
        const token = jwt.sign(
            { id: student.id, email: student.email },
            "mysecretkey",
            { expiresIn: "2d" }
        );

        res.json({
            message: `welcome ${student.name},login sucessful`,
            token: token,
        });
    });
});
module.exports = { loginstudent };