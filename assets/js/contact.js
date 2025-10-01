
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

const searchFab = document.querySelector('.search-fab');
if (searchFab) {
    searchFab.addEventListener('click', () => {
        const numero = '573116539095'; 
        const mensaje = encodeURIComponent('Hola, deseo más información sobre las reservas');
        const urlWhatsapp = `https://wa.me/${numero}?text=${mensaje}`;
        window.open(urlWhatsapp, '_blank'); 
    });
}

document.addEventListener('DOMContentLoaded');