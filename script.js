const form = document.getElementById('formulario');
const clave = document.getElementById('clave');
const validarClave = document.getElementById('validarClave');

form.addEventListener('submit', function(event) {
    if(clave.value !== validarClave.value) {
        alert('Las claves no coinciden');
        event.preventDefault();
    }
});

const video2=document.getElementById('video2');
let contador=0;

video2.addEventListener("ended",()=>{
    contador++;
    if(contador<10){
        video2.play();
    }
});
window.onload = () => video2.play();