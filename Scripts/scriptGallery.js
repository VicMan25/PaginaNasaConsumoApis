const apiUrl = 'https://images-api.nasa.gov/search';

function searchImages() {
    const query = document.getElementById('searchQuery').value;
    const galleryData = document.getElementById('gallery-data');
    const errorMessage = document.getElementById('error-message');
    galleryData.innerHTML = '';
    errorMessage.textContent = '';

    if (!query) {
        errorMessage.textContent = 'Please enter a search term.';
        return;
    }

    fetch(`${apiUrl}?q=${query}&media_type=image`)
        .then(response => response.json())
        .then(data => {
            const items = data.collection.items;
            if (items.length === 0) {
                errorMessage.textContent = 'No images found for this search.';
                return;
            }

            items.forEach(item => {
                const img = document.createElement('img');
                const nasaId = item.data[0].nasa_id;
                img.src = `https://images-assets.nasa.gov/image/${nasaId}/${nasaId}~orig.jpg`;
                img.alt = item.data[0].title;
                img.onclick = () => openModal(img.src);

                galleryData.appendChild(img);
            });
        })
        .catch(error => {
            errorMessage.textContent = 'An error occurred while fetching images.';
            console.error('Error fetching images:', error);
        });
}

// Modal Para mostrar imagen

function openModal(src) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    modal.style.display = 'block';
    modalImage.src = src;
}

function closeModal() {
    document.getElementById('imageModal').style.display = 'none';
}