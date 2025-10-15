const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// User data
const users = [];

// Course data
const courses = [
    {
        id: 1,
        title: "Course 1",
        description: "This is course 1"
    },
    {
        id: 2,
        title: "Course 2",
        description: "This is course 2"
    },
    {
        id: 3,
        title: "Course 3",
        description: "This is course 3"
    }
];

// Login endpoint
app.post("/login", (req, res) => {
    const { username, password } = req.body;
    const user = users.find((user) => user.username === username && user.password === password);
    if (user) {
        res.json({ message: "Login successful" });
    } else {
        res.status(401).json({ message: "Invalid username or password" });
    }
});

// Sign up endpoint
app.post("/signup", (req, res) => {
    const { username, password } = req.body;
    const existingUser = users.find((user) => user.username === username);
    if (existingUser) {
        res.status(400).json({ message: "Username already exists" });
    } else {
        users.push({ username, password });
        res.json({ message: "User created successfully" });
    }
});

// Get courses endpoint
app.get("/courses", (req, res) => {
    res.json(courses);
});

app.listen(port, () => {
    console.log('Server started on port ${port}');
});