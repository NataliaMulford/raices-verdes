//=====================================
// VALIDACIÓN FORMULARIO
//=====================================

const formulario = document.querySelector("form");

const nombre = document.querySelector('input[type="text"]');

const correo = document.querySelector('input[type="email"]');

const asunto = document.querySelectorAll('input[type="text"]')[1];

const mensaje = document.querySelector("textarea");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    if(nombre.value.trim()===""){

        alert("Ingrese su nombre.");

        nombre.focus();

        return;

    }

    if(correo.value.trim()===""){

        alert("Ingrese su correo.");

        correo.focus();

        return;

    }

    const expresion=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!expresion.test(correo.value)){

        alert("Correo electrónico inválido.");

        correo.focus();

        return;

    }

    if(asunto.value.trim()===""){

        alert("Ingrese un asunto.");

        asunto.focus();

        return;

    }

    if(mensaje.value.trim().length<10){

        alert("El mensaje debe tener mínimo 10 caracteres.");

        mensaje.focus();

        return;

    }

    alert("Mensaje enviado correctamente.");

    formulario.reset();

});