document.addEventListener("DOMContentLoaded", function () {
    const apodDataContainer = document.getElementById('apod-data');
    const apiKey = 'hKhc6ExCOg926LoY2eKDJzBMdnsismcSqM7mOLnd';
    const apiUrl = 'https://api.nasa.gov/planetary/apod';

    // Fetch API (NASA APOD)
    fetch(`${apiUrl}?api_key=${apiKey}`)
        .then(response => response.json())
        .then(data => {
            apodDataContainer.innerHTML = ''; // Limpiar el contenido de carga

            const mediaUrl = data.url;

            // Crear el contenido dependiendo si es un video de YouTube o una imagen
            if (mediaUrl.includes('youtube')) {
                const iframe = document.createElement('iframe');
                iframe.src = mediaUrl;
                iframe.frameBorder = '0';
                iframe.allowFullscreen = true;
                apodDataContainer.appendChild(iframe);
            } else {
                const img = document.createElement('img');
                img.src = mediaUrl;
                img.alt = data.title;
                apodDataContainer.appendChild(img);
            }

            // Crear y mostrar el título
            const title = document.createElement('h2');
            title.textContent = data.title;
            apodDataContainer.appendChild(title);

            // Crear y mostrar la explicación
            const explanation = document.createElement('p');
            explanation.textContent = data.explanation;
            apodDataContainer.appendChild(explanation);
        })
        .catch(error => {
            console.error('Error: No se pudo cargar la API', error);
            apodDataContainer.innerHTML = '<h2>Error: No se pudo cargar la imagen del día.</h2>';
        });
});