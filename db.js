var mongoose = require('mongoose');

// Usa MONGO_URL (Atlas) em produção ou LOCAL_MONGO_URL para desenvolvimento local
var mongoUrl = process.env.MONGO_URL || process.env.LOCAL_MONGO_URL || 'mongodb://localhost:27017/apimongodb';

try {
    mongoose.connect(mongoUrl);
    console.log('MongoDB conectando para ' + mongoUrl);
} catch (err) {
    console.error('Erro ao conectar ao MongoDB:', err.message);
    // Não falha o servidor para permitir que as rotas funcionem sem banco quando necessário
}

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