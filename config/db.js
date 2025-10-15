require('dotenv').config()
const mongoose = require('mongoose');
let ConnectionString = "mongodb+srv://melghara_db_user:iN3EIcULauZKQCC2@comp229.xuyu6df.mongodb.net/?retryWrites=true&w=majority&appName=Comp229"

module.exports = function(){

    mongoose.connect(ConnectionString);

    let mongodb = mongoose.connection;

    mongodb.on('error', console.error.bind(console, 'Connection Error: '));
    mongodb.once('open', ()=>{
        console.log('====> Connected to MongoDB.');
    })

    return mongodb;
}