const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    Image:String,
    caption:String
});

const postModele = mongoose.model('post', postSchema);

module.exports = postModele;