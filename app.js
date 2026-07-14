const express = require("express");
const mongoose = require("mongoose");
const Book = require("./models/Book");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/libraryDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// View Engine
app.set("view engine", "ejs");

// ================= HOME PAGE =================
app.get("/", async (req, res) => {
    try {
        const books = await Book.find();
        res.render("index", { books });
    } catch (err) {
        console.log(err);
    }
});

// ================= ADD BOOK PAGE =================
app.get("/add", (req, res) => {
    res.render("addBook");
});

// ================= SAVE BOOK =================
app.post("/add", async (req, res) => {
    try {
        const newBook = new Book({
            title: req.body.title,
            author: req.body.author,
            category: req.body.category,
            availability: req.body.availability
        });

        await newBook.save();
        res.redirect("/");
    } catch (err) {
        console.log(err);
    }
});

// ================= EDIT PAGE =================
app.get("/edit/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        res.render("editBook", { book });
    } catch (err) {
        console.log(err);
    }
});

// ================= UPDATE BOOK =================
app.post("/edit/:id", async (req, res) => {
    try {
        await Book.findByIdAndUpdate(req.params.id, {
            title: req.body.title,
            author: req.body.author,
            category: req.body.category,
            availability: req.body.availability
        });

        res.redirect("/");
    } catch (err) {
        console.log(err);
    }
});

// ================= DELETE BOOK =================
app.get("/delete/:id", async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.redirect("/");
    } catch (err) {
        console.log(err);
    }
});

// ================= START SERVER =================
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});