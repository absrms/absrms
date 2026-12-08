function saludar(nombre){
    alert ('Hola ' + nombre)
}

saludar ('Babi'); 

const TOGGLE_BTN = document.getElementById('toggle-theme-btn');
const ROOT = document.documentElement; 
TOGGLE_BTN.addEventListener('click', function () {
    ROOT.classList.toogle('dark-theme');
});