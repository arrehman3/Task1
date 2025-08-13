const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
require('dotenv').config();
const UserModel = require('./model/User')

// Fallback JWT secrets if .env is not configured
const MY_ACCESS_TOKEN = process.env.MY_ACCESS_TOKEN;
const REFRESH_TOKEN = process.env.REFRESH_TOKEN;

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

mongoose.connect('mongodb://127.0.0.1:27017/LoginForm')
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB', err);
  });

app.post('/register', (req, res) => {
  UserModel.create(req.body)
    .then(employees => res.json(employees))
    .catch(err => res.json(err))
})

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  UserModel.findOne({ email: email })
    .then(user => {
      if (user) {
        if (user.password === password) {

          const accessToken = jwt.sign({ id: user._id }, MY_ACCESS_TOKEN, { expiresIn: '15m' });
          const refreshToken = jwt.sign({ id: user._id }, REFRESH_TOKEN, { expiresIn: '7d' });

        
          res.cookie('accessToken', accessToken, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000,
            secure: false 
          });
          res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            secure: false 
          });

          res.json({ status: "Success", name: user.name });
          console.log(user.name);
        } else {
          res.json({ status: "Error", message: "The password is incorrect" });
        }
      } else {
        res.json({ status: "Error", message: "User not found" });
      }
    })
    .catch(err => res.json({ status: "Error", message: err.message }));
})

app.post('/refresh', (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) return res.sendStatus(401);

  jwt.verify(refreshToken, REFRESH_TOKEN_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);

    const newAccessToken = jwt.sign({ id: user.id }, MY_ACCESS_TOKEN, { expiresIn: '15m' });

    
    res.cookie('accessToken', newAccessToken, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000,
      secure: false 
    });

    res.json({ message: 'Token refreshed successfully' });
  })
})

app.get('/dashboard', (req, res) => {
  const accessToken = req.cookies.accessToken;

  if (!accessToken) return res.sendStatus(401);

  jwt.verify(accessToken, MY_ACCESS_TOKEN, (err, user) => {
    if (err) return res.sendStatus(403);
    res.json({ message: 'Welcome to the Dashboard', user })
  })
})

app.post('/logout', (req, res) => {

  res.clearCookie('accessToken', {
    path: '/',
    sameSite: 'lax',
    httpOnly: true
  });

  res.clearCookie('refreshToken', {
    path: '/',
    sameSite: 'lax',
    httpOnly: true
  });

  res.json({ message: 'Logged out successfully' });
});

app.listen(3000, () => {
  console.log('server is running');
})
