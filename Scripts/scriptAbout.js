const apiKey = 'hKhc6ExCOg926LoY2eKDJzBMdnsismcSqM7mOLnd';
const apiUrl = 'https://api.nasa.gov/EPIC/api/natural/date/2019-05-30';

fetch(`${apiUrl}?api_key=${apiKey}`)
    .then(response => response.json())
    .then(data => {
        const galleryData = document.getElementById('gallery-data');
        if (data && data.length > 0) {
            data.forEach(image => {
                const date = image.date.split(" ")[0].replace(/-/g, "/");
                const imgUrl = `https://epic.gsfc.nasa.gov/archive/natural/${date}/jpg/${image.image}.jpg`;
                const img = document.createElement('img');
                img.src = imgUrl;
                img.alt = `EPIC Image - ${image.centroid_coordinates.lat}, ${image.centroid_coordinates.lon}`;
                const slide = document.createElement('div');
                slide.appendChild(img);
                galleryData.appendChild(slide);
            });

            // Initialize the Slick carousel
            $('.slick-carousel').slick({
                infinite: true,
                slidesToShow: 1,
                slidesToScroll: 1,
                prevArrow: '<button class="slick-prev">Anterior</button>',
                nextArrow: '<button class="slick-next">Siguiente</button>',
                autoplay: true, /* Images will autoplay */
                autoplaySpeed: 4000, /* Speed between transitions */
                fade: true /* Smooth fade transition */
            });
        } else {
            console.error('No image data available.');
        }
    })
    .catch(error => console.error('Error:', error));