const socket = io();
let usuario = '';

function ingresar() {
    usuario = document.getElementById('usuario').value;
    if (usuario !== '') {
        document.getElementById('chat').style.display = 'block';
    }
}

function enviarMensaje() {
    const mensaje = document.getElementById('mensaje').value;
    socket.emit('chat:mensaje', {
        usuario: usuario,
        mensaje: mensaje
    });
    document.getElementById('mensaje').value = '';
}

document.getElementById('mensaje').addEventListener('keypress', () => {
    socket.emit('chat:escribiendo', usuario);
});

socket.on('chat:mensaje', (data) => {
    const mensajes = document.getElementById('mensajes');
    mensajes.innerHTML += `<p><strong>${data.usuario}:</strong> ${data.mensaje}</p>`;
});

socket.on('chat:escribiendo', (usuario) => {
    document.getElementById('escribiendo').innerText = `${usuario} está escribiendo...`;
    setTimeout(() => {
        document.getElementById('escribiendo').innerText = '';
    }, 2000);
});
