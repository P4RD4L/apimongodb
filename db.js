var mongoose = require('mongoose');

// Usa MONGO_URL (Atlas) em produção ou LOCAL_MONGO_URL para desenvolvimento local
var mongoUrl = process.env.MONGO_URL || process.env.LOCAL_MONGO_URL || 'mongodb://localhost:27017/apimongodb';

// mongoose.connect retorna uma Promise: sem .catch(), um erro de DNS/conexão
// derruba o processo (unhandled rejection) em vez de apenas logar.
mongoose.connect(mongoUrl, {
    serverSelectionTimeoutMS: 10000
}).then(function () {
    console.log('MongoDB conectado');
}).catch(function (err) {
    console.error('Erro ao conectar ao MongoDB:', err.message);
    // Não derruba o servidor; as rotas respondem com erro de banco quando chamadas
});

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
    token: { type: String, unique: true, sparse: true },
    createdAt: { type: Date, default: Date.now }
}, { collection: 'users' });

var Client = mongoose.model('Client', clientSchema, 'client');
var User = mongoose.model('User', userSchema, 'users');

module.exports = { Mongoose: mongoose, ClientSchema: clientSchema, UserSchema: userSchema, Client: Client, User: User }
