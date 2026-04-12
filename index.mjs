import 'dotenv/config';

import express from 'express';
import mysql from 'mysql2/promise';
const app = express();
app.set('view engine', 'ejs');
app.use(express.static('public'));
//for Express to get values using the POST method
app.use(express.urlencoded({extended:true}));
//setting up database connection pool, replace values in red
const pool = mysql.createPool({
    host: "rnr56s6e2uk326pj.cbetxkdyhwsb.us-east-1.rds.amazonaws.com",
    user: process.env.DB_USERNAME,
    password: process.env.DB_PWD,
    database: "rwe78jsygs75mbc1",
    connectionLimit: 10,
    waitForConnections: true
});
//routes
app.get('/', async(req, res) => {
   let sql = `SELECT authorId, firstName, lastName
              FROM authors
              ORDER BY lastName`;
   const [authors] = await pool.query(sql);
   let sqlC = `SELECT DISTINCT category 
               FROM quotes 
               ORDER BY category`;
    const [categories] = await pool.query(sqlC);
   res.render('home.ejs', {authors, categories})
});

// API to get the author info based on an author id
app.get('/api/author/:author_Id', async(req, res) => {
    let authorId = req.params.author_Id;
    let sql = `SELECT *
                FROM authors
                WHERE authorId = ?`;
    const [authorInfo] = await pool.query(sql, [authorId]);
    res.send(authorInfo) // displays info in JSON format
});

app.get('/searchByAuthor', async(req, res) => {
    try {
        console.log(req);
        let authorId = req.query.authorId;
        console.log(authorId);
        let sql =  `SELECT quote, firstName, lastName 
                    FROM authors
                    NATURAL JOIN quotes
                    WHERE authorId LIKE ${authorId} `;
        const [rows] = await pool.query(sql);
        res.render("quotes.ejs",{rows});
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});

app.get("/dbTest", async(req, res) => {
   try {
        const [rows] = await pool.query("SELECT CURDATE()");
        res.send(rows);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});//dbTest

// Searching Quotes by Keyword
app.get("/searchByKeyword", async(req, res) => {
   try {
        let keyword = req.query.keyword;
        let sql = `SELECT quote, firstName, lastName, authorId
                   FROM quotes
                   NATURAL JOIN authors
                   WHERE quote LIKE ?`;
        let sqlParams = [`%${keyword}%`]
        const [rows] = await pool.query(sql, sqlParams);
        res.render("quotes.ejs", {rows});
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});

app.get("/searchByCategory", async(req,res) => {
    try {
        console.log(req)
        let category = req.query.category;
        let sql =  `SELECT quote, firstName, lastName, authorId FROM quotes NATURAL JOIN authors WHERE category LIKE "${category}"`;
        const [rows] = await pool.query(sql);
        res.render("quotes.ejs",{rows});
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});

app.get("/searchByLikes", async(req,res) => {
    try {
        console.log(req)
        let likes1 = req.query.num1;
        let likes2 = req.query.num2;
        let sql =  `SELECT quote, firstName, lastName, likes, authorId 
                    FROM quotes
                    NATURAL JOIN authors 
                    WHERE likes BETWEEN ${likes1} AND ${likes2}
                    ORDER BY likes DESC `;
        const [rows] = await pool.query(sql);
        res.render("likes.ejs",{rows});
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});

app.listen(3000, ()=>{
    console.log("Express server running")
})