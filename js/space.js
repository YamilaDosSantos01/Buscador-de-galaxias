// Esperamos a que cargue toda la página
document.addEventListener('DOMContentLoaded', function() {
  
  // Elementos del HTML que vamos a usar
  const btnBuscar = document.getElementById('btnBuscar');
  const inputBuscar = document.getElementById('inputBuscar');
  const contenedor = document.getElementById('contenedor');
  
  // Escuchamos cuando hacen click en el botón
  btnBuscar.addEventListener('click', function() {
    // Agarar lo que escribió el usuario y le sacamos los espacios
    const palabraBusqueda = inputBuscar.value.trim();
    
    // Si no escribió nada mostramos un mensaje
    if (palabraBusqueda === '') {
      alert('Escriba algo para buscar');
      return;
    }
    
    // Si escribió algo buscamos las imágenes
    buscarImagenes(palabraBusqueda);
  });
  
  // Permitimos buscar con Enter
  inputBuscar.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      btnBuscar.click();
    }
  });
  
  // Función que busca las imágenes en la API de la NASA
  function buscarImagenes(termino) {
    // La URL con el término de búsqueda
    const url = `https://images-api.nasa.gov/search?q=${termino}`;
    
    // Mostramos un mensaje mientras carga
    contenedor.innerHTML = '<div class="text-center"><p>Buscando imágenes...</p></div>';
    
    // Hacemos la petición a la NASA usando fetch
    fetch(url)
      .then(response => response.json())  
      .then(data => {
        mostrarResultados(data);  
      })
      .catch(error => {
        // Si hay errores lo mostramos
        contenedor.innerHTML = '<div class="text-center"><p class="text-danger">Error al buscar imágenes. Intentá de nuevo.</p></div>';
        console.error('Error:', error);
      });
  }
  
  //  Función que muestra los resultados en la página
  function mostrarResultados(data) {
    // Sacamos los items de la respuesta
    const items = data.collection.items;
    
    // Si no hay resultados mostramos un mensaje
    if (items.length === 0) {
      contenedor.innerHTML = '<div class="text-center"><p>No se encontraron imágenes para esa búsqueda.</p></div>';
      return;
    }
    
    // Limpiamos el contenedor
    contenedor.innerHTML = '';
    
    // Creamos una fila con el sistema de Bootstrap
    const row = document.createElement('div');
    row.className = 'row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3';
    
    // Por cada resultado, creamos una tarjeta
    items.forEach(item => {
      const datos = item.data[0];  // Info del item (título, descripción, fecha)
      const links = item.links;     // Links a las imágenes
      
      // Solo mostramos si tiene imagen
      if (links && links[0]) {
        const tarjeta = crearTarjeta(datos, links[0].href);
        row.appendChild(tarjeta);
      }
    });
    
    // Agregamos todas las tarjetas al contenedor
    contenedor.appendChild(row);
  }
  
  // Crea una tarjeta individual
  function crearTarjeta(datos, urlImagen) {
    // Creamos la columna
    const col = document.createElement('div');
    col.className = 'col';
    
    // Creamos el HTML de la tarjeta
    col.innerHTML = `
      <div class="card shadow-sm h-100">
        <img src="${urlImagen}" class="card-img-top" alt="${datos.title}" style="height: 200px; object-fit: cover;">
        <div class="card-body">
          <h5 class="card-title">${datos.title}</h5>
          <p class="card-text">${datos.description || 'Sin descripción disponible.'}</p>
          <p class="card-text">
            <small class="text-muted">
              Fecha: ${datos.date_created ? new Date(datos.date_created).toLocaleDateString('es-ES') : 'No disponible'}
            </small>
          </p>
        </div>
      </div>
    `;
    
    return col;
  }
  
}); 