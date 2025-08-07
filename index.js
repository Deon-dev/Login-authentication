const express = require('express');
const app = express();
const bcrypt = require('bcrypt');
const path = require('path');
const Port = 5000;
const collection = require('./models/student');
const session = require('express-session');
const flash = require('express-flash');

// convert to JSON format
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'))
app.use(express.static('public'));
app.use(express.urlencoded({extended:true}))


// session middleware
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: true }
}))


// flash middleware
app.use(flash());

app.get('/', (req, res) => {
    req.flash('info', 'Login successfully');
    res.render('login.ejs')
})

app.get('/signup', (req, res) => {
    req.flash('You have signed up succesfully')
    res.render('signup.ejs')
})

app.get('/home', (req, res) => {
    res.render('home.ejs')
})






app.listen(Port, () => {
    console.log(`Server is running on http://localhost:` + Port)
})