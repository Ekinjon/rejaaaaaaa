console.log("Starting Web Server");
const express = require("express");
const app = express();
const db = require("./server").db();
const mongodb = require("mongodb");

// const fs = require("fs");


// let user;
// fs.readFile("database/user.json", "utf8", (err, data) => {
//     if(err) {
//         console.log("ERROR:", err);
//     }else {
//         user = JSON.parse(data)
//     }
// });



//We have four steps to create web server


// first step-expressga kirib kelayotgan malutlarga bog'liq bolgan codelar 

app.use(express.static("public"));              
app.use(express.json());    //app.use-Express ilovasiga middleware funksiyalarini ulash uchun ishlatiladi.            
app.use(express.urlencoded ({extended: true}));  

//1.har qanday brauzerda kirib kelayotgan zaproslarchun ochiq degan manoni anglatadi 
//2.client va server orasidagi data jason format kurinishida- shu code kirib kelayptgan datani objectga ozgartirib beradi.
//3.помогает серверу получать и читать данные, отправленные пользователем через HTML-форму

//secod step: Session

//third step: We choose BSSR

// app.set-Express ilovasining sozlamalarini o‘rnatish yoki o‘zgartirish uchun ishlatiladi.

app.set("views","folderViews"); 
app.set("view engine", "ejs"); 

//1.указывает Express, в какой папке находятся HTML-шаблоны (EJS-файлы).
//2.указывает Express, какой шаблонизатор использовать для отображения страниц.
// "view engine" — настройка, отвечающая за шаблонизатор 
//"ejs" — название шаблонизатора.

//4
// app.get("/", function(req, res) {
//     res.send("Welcome to our restaurant");
// });

// app.get("/menu", function(req, res) {
//     res.send("Our Menu");
// });
//app.get()
// Назначение: создаёт маршрут (Route) для обработки GET-запросов.

// Основные части:
// - app.get() — создаёт маршрут.
// - "/" — адрес маршрута (его можно выбрать самостоятельно).
// - req (Request) — запрос пользователя.
// - res (Response) — ответ сервера пользователю.
// - res.send() — отправляет ответ пользователю.

app.post("/create-item", (req, res) => {
    console.log("User entered /create-item");
    
    const newReja = req.body.reja;
    db.collection("plans").insertOne({ reja: newReja }, (err, data) => {
        if (err) {
            console.log(err);
            res.status(500).json({ error: "smth went wrong" });
        } else {
            console.log(data.ops);
            res.json(data.ops[0]);
        }
    });
});

app.post("/delete-item", (req, res) => {
    const id = req.body.id;
    db.collection("plans").deleteOne(
        { _id: new mongodb.ObjectId(id) },
        function (err, data) {
            if (err) {
                console.log(err);
                res.status(500).json({ error: "smth went wrong" });
            } else {
                res.json({ state: "success" });
            }
        }
    );
});

app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans").findOneAndUpdate(
    { _id: new mongodb.ObjectId(data.id) },
    { $set: { reja: data.new_input } },
    function (err, data) {
      res.json({ state: "success" });
    }
  );
});


app.post("/delete-all", (req, res) => {
  if (req.body.delete_all) {
    db.collection("plans").deleteMany({}, function () {
      res.json({ state: "hamma rejalar ochirildi" });
    });
  }
});


app.get("/", function (req, res) {
    console.log("User entered /");
    db.collection("plans")
    .find()
    .toArray((err,data) => {
        if(err) {
            console.log(err);
            res.end("smth went wrong");
        } else {
              res.render("reja", {items: data});
        }
    });
   
});

/***************************/
// app.get('/author', (req, res) => {
//     res.render('author', {user: user});
// })
 
/*********************************** */

// const server = http.createServer(app);
// let PORT = 3000
// server.listen(PORT, function () {
//     console.log(`The server is runnig successfuly on port: ${PORT}, http://localhost:${PORT}`);
// });



// http.createServer(app)	Express ilovasi asosida HTTP server yaratadi.
// PORT = 3000	Server ishlaydigan port raqamini belgilaydi.
// server.listen()	Serverni ishga tushiradi va portni tinglaydi.
// console.log()	agar port bish bolsa Terminalga xabar chiqaradi. 

module.exports = app;