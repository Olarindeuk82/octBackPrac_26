// Custom DNS only on your own machine, not on Vercel
if (!process.env.VERCEL) {
    require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
}

const express = require("express");
const ejs = require("ejs");
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./db");
dotenv.config();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(express.json({ limit: "10mb" }));
app.use(cors());

// Connect to the database before any route runs
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        console.error("DB connection failed:", err.message);
        res.status(500).json({ message: "Database connection failed" });
    }
});

const UserRoutes = require("./routes/user.routes");
app.use("/api/v1/", UserRoutes);




//creating a request syntax
//app.get(path,callback)
app.get("/", (request, response) => {
    response.send("Application working fine");
})

let studentObj = {
    fullname: "Umar olarinde",
    complexion: "dark",
    age: 16,
    height: "6ft"
}


let studentsArr = [
    {
        fullname: "Adeoti Solomon",
        gender: "Male",
        complexion: "fair",
        age: 16,
        height: "6ft"
    },
    {
        fullname: "Dimson chinoye",
        gender: "Female",
        complexion: "dark",
        age: 21,
        height: "5.5ft"
    },
    {
        fullname: "Kajola Aderemi",
        gender: "Male",
        complexion: "light",
        age: 18,
        height: "5.8ft"
    },
    {
        fullname: "Adedoyin Dairo",
        gender: "Female",
        complexion: "light",
        age: 24,
        height: "5.1ft"
    },
    {
        fullname: "Akinyemi Adebayo",
        gender: "Male",
        complexion: "caramel",
        age: 35,
        height: "6.5ft"
    },
    {
        fullname: "koladele Adekunle",
        gender: "Male",
        complexion: "dark",
        age: 27,
        height: "8ft"
    },
    {
        fullname: "Araoti Ademola",
        gender: "Male",
        complexion: "dark",
        age: 19,
        height: "5.9ft"
    },
    {
        fullname: "Agoro Temilade Abideal",
        gender: "Female",
        complexion: "caramel",
        age: 25,
        height: "7.6ft"
    },
    {
        fullname: "Evans ojuma",
        gender: "Male",
        complexion: "chocolate",
        age: 36,
        height: "8ft"
    },
    {
        fullname: "Aisha Adekanye",
        gender: "Female",
        complexion: "light",
        age: 24,
        height: "6.0ft"
    }

]


app.get("/allStudents", (req, res) => {
    res.render("allStudents", { studentsArr })
})

app.get("/students", (req, res) => {
    res.send(studentsArr)
})


app.get("/student", (req, res) => {
    res.render("student", { studentObj })
})

app.get("/student", (req, res) => {
    res.send(studentObj)

})


app.get("/indexejs", (req, res) => {
    let gender = "female"
    res.render("index", { gender })
})

app.get("/file", (req, res) => {
    console.log("something");
    console.log(__dirname);
    let dir = path.join(__dirname, "index.html")
    res.sendFile(dir)


})
app.get("/img", (req, res) => {
    let dir = path.join(__dirname, "image.png")
    res.sendFile(dir)
})

app.post("/deleteStudents/:id", (req, res) => {
    console.log(req.params);
    // const id = res.params.id
    const { id } = req.params
    studentsArr.splice(id, 1)

    res.render("allStudents", { studentsArr })
})
app.post("/editStudents/:id", (req, res) => {
    // console.log(req.params);
    // const { id } = req.params
    // studentsArr.splice(id, 1, req.body)
    // res.render("allStudents", { studentsArr })

})

app.get("/addStudent", (req, res) => {
    res.render("addStudent")
})

app.post("/addStudent", (req, res) => {
    console.log("i am working");

    console.log(req.body);
    studentsArr.push(req.body);
    res.redirect("/allStudents");

})
// Only start a server locally; Vercel uses the export below
if (!process.env.VERCEL) {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
}

module.exports = app;