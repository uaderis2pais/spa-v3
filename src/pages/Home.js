import getData from '../utils/getData';

const Home = async () => {
  const launches = await getData();
  if (!launches) {
    return `<div class="Error"><h2>No se pudo cargar la información. Reintenta más tarde.</h2></div>`;
  }

  if (!Array.isArray(launches) || launches.length === 0) {
    return `<div class="Empty"><h2>No hay lanzamientos para mostrar.</h2></div>`;
  }

  const view = `
  <div class="Launches">
    ${
      launches.map(launch => `
        <article class="Launch-card">
          <a href="#/${launch.id}">
            <img src="${launch.links.patch.small || 'https://via.placeholder.com/150?text=No+Image'}" alt="${launch.name}">
            <h2>${launch.name}</h2>
          </a>
        </article>
      `).join('')
    }
  </div>
  `;
  
  return view;
};

export default Home;
