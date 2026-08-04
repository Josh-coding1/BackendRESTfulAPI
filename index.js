//dependencies
const express = require("express");
const mongoose = require("mongoose");
const Member = require("./models/member.model.js");
const memberRoute = require("./routes/member.route.js");
const app = express();


app.use(express.json());
app.use(express.urlencoded({extended: false}));


// routes
// http://localhost:3000/api/members in chrome to connect once server is running
app.use("/api/members", memberRoute);

//localhost:3000 in google chrome to connect 
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
//this is so the server updates automatically 
//instead of having to start and stop the server after every change
app.get('/', (req, res) => {
    res.send("Hello from node api server updated");
});

//connect to the mongdb database 
mongoose.connect("mongodb+srv://admin:4afJyhTbSLnCGKRu@gymmember.upervof.mongodb.net/?retryWrites=true&w=majority&appName=GymMember")
.then(() =>{
    console.log("Connected to db"); //confirm connection in console
})
.catch(() => { 
    console.log("Connection failed"); //connection failed print this to console
});


/*
 References 
  ->https://www.youtube.com/watch?v=_7UQPve99r4&t=32s
  ->https://www.youtube.com/watch?v=9OfL9H6AmhQ
  */