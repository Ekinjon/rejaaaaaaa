const http = require("http");
const app = require("./app");
const mongodb = require("mongodb");
let db;
const connectionString = "mongodb+srv://kakharoverkinjon_db_user:3497085Ek@cluster0.pdd862t.mongodb.net/"
mongodb.connect(connectionString, 
    {
    useNewUrlParser: true,
    useUnifiedTopology: true,
},
(err,client)=> {
    if(err) console.log("ERROR on connection MongoDb");

    else{
        console.log("MongoDb conection succeed");
       module.exports = client;
        const app = require("./app");
        const server = http.createServer(app);
let PORT = 3000
server.listen(PORT, function () {
    console.log(`The server is runnig successfuly on port: ${PORT}, http://localhost:${PORT}`);
});

    }
});

