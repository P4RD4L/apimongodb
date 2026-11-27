var mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URL);

var clientSchema = new mongoose.Schema({
    name: String,
    email: String
    }, { collection: 'client' }
);

var userSchema = new mongoose.Schema({
    googleId: { type: String, unique: true, sparse: true },
    name: String,
    email: String,
    picture: String,
    token: String,
    createdAt: { type: Date, default: Date.now }
}, { collection: 'users' });

var Client = mongoose.model('Client', clientSchema, 'client');
var User = mongoose.model('User', userSchema, 'users');

module.exports = { Mongoose: mongoose, ClientSchema: clientSchema, UserSchema: userSchema, Client: Client, User: User }