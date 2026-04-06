const apiKey = 'hKhc6ExCOg926LoY2eKDJzBMdnsismcSqM7mOLnd';
const apiUrl = `https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=1000&api_key=${apiKey}`;

function fetchMarsPhotos() {
    const galleryData = document.getElementById('gallery-data');
    const errorMessage = document.getElementById('error-message');
    galleryData.innerHTML = '';
    errorMessage.textContent = '';

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const photos = data.photos;
            if (photos.length === 0) {
                errorMessage.textContent = 'No photos found for this date.';
                return;
            }

            photos.forEach(photo => {
                const img = document.createElement('img');
                img.src = photo.img_src;
                img.alt = `Mars Rover Photo - ${photo.camera.full_name}`;
                img.onclick = () => openModal(img.src); // Open modal on click

                galleryData.appendChild(img);
            });
        })
        .catch(error => {
            errorMessage.textContent = 'An error occurred while fetching photos.';
            console.error('Error fetching photos:', error);
        });
}

// Modal Para mostrar imagenes

function openModal(src) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    modal.style.display = 'block';
    modalImage.src = src;
}

function closeModal() {
    document.getElementById('imageModal').style.display = 'none';
}

window.onload = fetchMarsPhotos;