const mongoose = require('mongoose');
const connect = mongoose.connect('mongodb://localhost:27017/login-tut');

connect.then(() => {
    console.log('Database connected successfully');
}) .catch(() => {
    console.log('Database cannot be connected');
})

// create schema
const loginSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    }
});

const collection = mongoose.model('studentApply', loginSchema);

module.exports = collection;