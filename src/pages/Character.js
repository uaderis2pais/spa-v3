import getData from '../utils/getData';

const Character = async () => {
    const hash = location.hash.slice(1); // quitamos toLowerCase
    const idMatch = hash.match(/^\/([\w-]+)$/); // letras, números y guiones
    const id = idMatch ? idMatch[1] : null;

    if (!id) {
        return `<div class="Error404"><h1>Lanzamiento no encontrado</h1></div>`;
    }

    const launch = await getData(id);
    if (!launch) {
        return `<div class="Error404"><h1>Error cargando detalles</h1></div>`;
    }

    const imgSrc = launch.links?.patch?.large || "https://via.placeholder.com/300?text=No+Image";

    const failures = Array.isArray(launch.failures) && launch.failures.length > 0
        ? `<ul>${launch.failures.map(f => `<li>${f.reason}</li>`).join('')}</ul>`
        : '<p>No hubo fallas reportadas</p>';

    const view = `
        <div class="Launch-inner">
            <div class="Launch-photo">
                <img src="${imgSrc}" alt="${launch.name}">
            </div>
            <div class="Launch-info">
                <h2>${launch.name}</h2>
                <h3>Número de vuelo: ${launch.flight_number}</h3>
                <h3>Fecha y hora de despegue: ${new Date(launch.date_utc).toLocaleString()}</h3>
                <h3>Detalle: ${launch.details || 'Sin detalles disponibles'}</h3>
                <h3>Fallas:</h3>
                ${failures}
                <a href="#/" class="back-link">← Volver</a>
            </div>
        </div>
    `;

    return view;
};

export default Character;
