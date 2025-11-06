const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static(__dirname + '/public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
})

io.on('connection', (socket) => {
    console.log('Пользователь подключидся!');

    socket.emit('chat message', 'ЙЙОООООООООУ ЧУВАК, добро пожаловать в анонимный чат!!!')

    socket.on('chat message', (msg) => {
        io.emit('chat message', msg);
    })

})

server.listen(3000, () => {
    console.log('Сервер запущен на 3000');
})