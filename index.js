// mostrar y ocultar contrasena

const botonMostrar = document.getElementById("mostrarContrasena");
const contrasena = document.getElementById("contrasena");

botonMostrar.textContent = "👁";

botonMostrar.addEventListener("click", function () {

    if (contrasena.type === "password") {

        contrasena.type = "text";

    } else {

        contrasena.type = "password";

    }

});


// formulario

const formulario = document.getElementById("formularioInicio");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const correo = document.getElementById("correo").value.trim();
    const clave = contrasena.value.trim();


    // revisar campos

    if (correo === "" || clave === "") {

        mensaje.textContent = "Completa todos los campos.";
        return;

    }


    // revisar correo

    if (!correo.includes("@")) {

        mensaje.textContent = "Ingresa un correo valido.";
        return;

    }


    // formulario correcto

    mensaje.textContent = "Inicio de sesion correcto.";

});