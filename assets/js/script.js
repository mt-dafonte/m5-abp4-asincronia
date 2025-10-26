
//DATOS USUARIO
const usuario = {
    nombre: 'Juan',
    correo: 'juan@micorreo.cl',
    ciudad: 'Talca'
}

//VALIDAR CAMPOS
function validarCampos() {
    const nombre = document.getElementById('inputNombre').value.trim();
    const correo = document.getElementById('inputCorreo').value.trim();
    const ciudad = document.getElementById('inputCiudad').value.trim();

    if (!nombre || !correo || !ciudad) {
        alert('Por favor, ingrese todos los datos');
        return false;
    }
    return { nombre, correo, ciudad };
}


//USO DE CALLBACKS
function obtenerUsuarioCallback(callback, usuario) {
    setTimeout(() => {
        callback(usuario);
    }, 2000);
}


function mostrarUsuario(usuario) {
    console.log(`Nombre: ${usuario.nombre}`);
    console.log(`Correo: ${usuario.correo}`);
}

obtenerUsuarioCallback(mostrarUsuario, usuario);

//Botón Callback
const btnCallback = document.getElementById('btnCallback');

btnCallback.addEventListener('click', () => {
    const datosUsuario = validarCampos();
    if (!datosUsuario) return;


    //Mostrar en el DOM
    const mensaje = document.getElementById('mensajeDatos');
    mensaje.textContent = 'Cargando datos...';

    //Llamar mostrarUsuario para datos en consola y además mostrar datos en el DOM
    obtenerUsuarioCallback((user) => {
        mostrarUsuario(user);

        mensaje.innerHTML = `
    <strong>** Callback **</strong><br>
    Nombre: <strong>${datosUsuario.nombre}</strong><br>
    Correo: <strong>${datosUsuario.correo}</strong> 
    `;
    }, datosUsuario);
});


/* Con función anónima ( más usado)
obtenerUsuarioCallback(
    (usuario) => {
        console.log(`Nombre: ${usuario.nombre}`);
        console.log(`Correo: ${usuario.correo}`);
    }
);
*/


// USO DE PROMESAS
function obtenerUsuarioPromesa(usuario) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(usuario);
        }, 2000);
    });
}

const btnPromise = document.getElementById('btnPromise');

btnPromise.addEventListener('click', () => {
    const datosUsuario = validarCampos();
    if (!datosUsuario) return;

    //Mostrar en el DOM
    const mensaje = document.getElementById('mensajeDatos');
    mensaje.textContent = 'Cargando datos...';


    obtenerUsuarioPromesa(usuario)
        .then((usuario) => {
            console.log(`Nombre: ${usuario.nombre}`);
            console.log(`Ciudad: ${usuario.ciudad}`);

            console.log(`Nombre: ${datosUsuario.nombre}`);
            console.log(`Nombre: ${datosUsuario.ciudad}`);

            //Mostrar en el DOM
            mensaje.innerHTML = `
        <strong>** Promise **</strong><br>
        Nombre: <strong>${datosUsuario.nombre}</strong><br>
        Ciudad: <strong>${datosUsuario.ciudad}</strong>
        `;
        })
        .catch((error) => {
            console.error('Error:', error);
            mensaje.textContent = 'Ocurrió un error al obtener los datos';
        });
});


//USO DE AYNC AWAIT
async function obtenerUsuarioAsync(usuario) {
    const user = await obtenerUsuarioPromesa(usuario);
    return user;
}

const btnAsyncAwait = document.getElementById('btnAsyncAwait');

btnAsyncAwait.addEventListener('click', async () => {
    const datosUsuario = validarCampos();
    if (!datosUsuario) return;

    const mensaje = document.getElementById('mensajeDatos');
    mensaje.textContent = 'Cargando datos...';

    try {
        const user = await obtenerUsuarioAsync(usuario);

        console.log(`Nombre: ${user.nombre}`);
        console.log(`Correo: ${user.correo}`);
        console.log(`Ciudad: ${user.ciudad}`);

        console.log(`Nombre: ${datosUsuario.nombre}`);
        console.log(`Correo: ${datosUsuario.correo}`);
        console.log(`Ciudad: ${datosUsuario.ciudad}`);

        mensaje.innerHTML = `
        <strong>** Async/Await **</strong><br>
        Nombre: <strong>${datosUsuario.nombre}</strong><br>
        Correo: <strong>${datosUsuario.correo}</strong><br>
        Ciudad: <strong>${datosUsuario.ciudad}</strong>
        `;
    } catch (error) {
        console.error('Error', error);
        mensaje.textContent = 'Ocurrió un error al obtener los datos';
    }
});

obtenerUsuarioAsync(usuario);