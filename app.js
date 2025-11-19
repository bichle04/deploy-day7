const express = require('express');
const app = express();
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Hello World, This is HOME router');
});

router.get('/profile', (req, res) => {
    res.send('Hello World, This is PROFILE router');
});

router.get('/login', (req, res) => {
    res.send('Hello World, This is LOGIN router');
});

router.get('/logout', (req, res) => {
    res.send('Hello World, This is LOGOUT router');
});

app.use('/', router);
app.listen(process.env.port || 3000);
console.log('Web Server is listening at port ' + (process.env.port || 3000)); 
console.log(`Server running at   http://localhost:${process.env.port || 3000}/`);