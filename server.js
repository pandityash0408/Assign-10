const express = require("express");
const bodyParser = require("body-parser");
const { MongoClient } = require("mongodb");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
let db;

client.connect().then(() => {
    db = client.db("company");
    console.log("MongoDB Connected");
});

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

// INSERT
app.post("/insert", async (req, res) => {
    await db.collection("employees").insertOne(req.body);
    res.send("Employee Inserted");
});

// SELECT
app.post("/select", async (req, res) => {

    const emp = await db.collection("employees")
        .findOne({ id: req.body.id });

    if (emp) {
        res.send(`
            <h2>Employee Found</h2>
            ID: ${emp.id} <br>
            Name: ${emp.name} <br>
            Address: ${emp.address} <br><br>
            <a href="/">Go Back</a>
        `);
    } else {
        res.send("Employee Not Found <br><a href='/'>Go Back</a>");
    }
});


// UPDATE
app.post("/update", async (req, res) => {
    await db.collection("employees").updateOne(
        { id: req.body.id },
        { $set: { name: req.body.name, address: req.body.address } }
    );
    res.send("Employee Updated");
});

// DELETE
app.post("/delete", async (req, res) => {
    await db.collection("employees").deleteOne({ id: req.body.id });
    res.send("Employee Deleted");
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});
