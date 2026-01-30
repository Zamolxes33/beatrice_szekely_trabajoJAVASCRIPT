document.addEventListener('DOMContentLoaded', () => {
    const noticiasContainer = document.getElementById('noticias-container');
    if (!noticiasContainer) return;

    // 1. El fetch busca los datos
    fetch('js/datos.json') 
        .then(response => response.json())
        .then(noticias => {
            // 2. Limpiamos el spinner
            noticiasContainer.innerHTML = ''; 

            // 3. Creamos las tarjetas profesionales
            noticias.forEach((noticia, index) => {
                const card = document.createElement('article');
                card.classList.add('noticia-card');
                
                // Efecto de aparición suave
                card.style.animationDelay = `${index * 0.2}s`;

                card.innerHTML = `
                    <div class="noticia-img-container">
                        <img src="${noticia.imagen}" alt="${noticia.titulo}" onerror="this.src='https://via.placeholder.com/400x250?text=Bufete+Székely'">
                    </div>
                    <div class="noticia-body">
                        <p class="fecha">${noticia.fecha}</p>
                        <h3>${noticia.titulo}</h3>
                        <p>${noticia.resumen}</p>
                        <a href="#" class="leer-mas">Leer noticia completa →</a>
                    </div>
                `;  
            document.addEventListener('DOMContentLoaded', () => {
    const noticiasContainer = document.getElementById('noticias-container');
    if (!noticiasContainer) return;

    // Queremos que el spinner se vea un ratito
    setTimeout(() => {
        // En lugar de cargar noticias, ponemos un mensaje fijo elegante
        noticiasContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #666;">
                <i class="fas fa-info-circle" style="font-size: 2rem; color: #C9A96E; margin-bottom: 1rem;"></i>
                <p>Nuestra actualidad jurídica se actualiza semanalmente.</p>
                <p><strong>Próximamente nuevas publicaciones.</strong></p>
            </div>
        `;
    }, 2000); // Se queda girando 2 segundos
});