document.addEventListener('DOMContentLoaded', () => {
    const serviciosContainer = document.querySelector('#productos .productos-container');
    let servicios = [];
    const numeroWhatsappDueno = '5492246586766'; // Reemplazar con el número de la clínica

    // Cargar servicios desde el JSON
    fetch('productos.json')
        .then(response => response.json())
        .then(data => {
            servicios = data;
            mostrarServicios();
        });

    function mostrarServicios() {
        serviciosContainer.innerHTML = '';
        servicios.forEach(servicio => {
            const servicioCard = crearServicioCard(servicio);
            serviciosContainer.appendChild(servicioCard);
        });
    }

    function crearServicioCard(servicio) {
        const div = document.createElement('div');
        div.classList.add('producto'); // Se mantiene la clase para no romper estilos
        div.innerHTML = `
            <img src="${servicio.imagen}" alt="${servicio.nombre}">
            <h3>${servicio.nombre}</h3>
            <p class="especialista">${servicio.especialista}</p>
            <div class="cantidad-container">
                <button class="solicitar-servicio" data-id="${servicio.id}"><i class="fa-solid fa-plus"></i> Solicitar</button>
            </div>
        `;
        div.querySelector('.solicitar-servicio').addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            solicitarServicioWhatsapp(id);
        });
        return div;
    }

    function solicitarServicioWhatsapp(id) {
        const servicio = servicios.find(s => s.id === id);
        if (servicio) {
            const mensaje = `Hola, me gustaría solicitar una cita para el servicio de ${servicio.nombre} con ${servicio.especialista}.`;
            const urlWhatsapp = `https://api.whatsapp.com/send?phone=${numeroWhatsappDueno}&text=${encodeURIComponent(mensaje)}`;
            window.open(urlWhatsapp, '_blank');
        }
    }
});
