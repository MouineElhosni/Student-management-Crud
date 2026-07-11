const express = require("express");
const cors = require("cors");
const mysql = require("mysql");

const app = express();

console.log("MY SERVER RUNNING");

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crud"
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL connected");
    }
});

app.get("/students", (req, res) => {
    const sql = "SELECT * FROM students";

    db.query(sql, (err, data) => {
        if (err) return res.json(err);

        return res.json(data);
    });
});
app.post("/students", (req, res) => {

    const sql = 
    "INSERT INTO students (`name`,`email`) VALUES (?,?)";

    const values = [
        req.body.name,
        req.body.email
    ];

    db.query(sql, values, (err, data) => {

        if(err)
            return res.json(err);

        return res.json("Student added successfully");

    });

});
// DELETE STUDENT
app.delete("/students/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM students WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        return res.json({
            message: "Student deleted successfully"
        });

    });

});
// UPDATE STUDENT
app.put("/students/:id", (req, res) => {

    const id = req.params.id;

    const sql = "UPDATE students SET name = ?, email = ? WHERE id = ?";

    const values = [
        req.body.name,
        req.body.email,
        id
    ];

    db.query(sql, values, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        return res.json({
            message: "Student updated successfully"
        });

    });

});



app.listen(8081, () => {
    console.log("Listening on port 8081");
});