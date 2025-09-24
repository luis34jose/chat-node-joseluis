const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('Un usuario se ha conectado');

    socket.on('chat:mensaje', (data) => {
        io.emit('chat:mensaje', data);
    });

    socket.on('chat:escribiendo', (usuario) => {
        socket.broadcast.emit('chat:escribiendo', usuario);
    });
});

http.listen(4000, () => {
    console.log('Servidor escuchando en http://localhost:4000');
});
