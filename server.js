const app = require('./src/app');
require('dotenv').config();//maintain .env file and it's variables.

const connectDB = require('./src/db/db');//import the function to connect to mongoDB

connectDB();//connects to database in mongoDB

app.listen(3000, ()=> {
    console.log('sever has started at port:3000');
    //starts the server
})