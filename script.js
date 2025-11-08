const accessKey = '2jYN2-va4buzKSxalChWUC2MruZVQJC8qEKa8e6R-vk';

const searchForm = document.querySelector('form');
const searchInput = document.querySelector('.search-input');
const imagesContainer = document.querySelector('.images-container');
const loadMoreBtn = document.querySelector('.loadMoreBtn');

let page = 1;
let currentQuery = "";

// Fetch images from Unsplash API
const fetchImages = async (query, pageNo) => {
    try {
        if (pageNo === 1) {
            imagesContainer.innerHTML = '';
        }

        const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=28&page=${pageNo}&client_id=${accessKey}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.results.length > 0) {
            data.results.forEach(photo => {
                const imageDiv = document.createElement('div');
                imageDiv.classList.add('imageDiv');

                imageDiv.innerHTML = `
                    <img src="${photo.urls.regular}" alt="${photo.alt_description || 'Image'}">
                `;

                const overlay = document.createElement('div');
                overlay.classList.add('overlay');

                const overlayText = document.createElement('h3');
                overlayText.innerText = photo.alt_description || "Untitled Image";

                overlay.appendChild(overlayText);
                imageDiv.appendChild(overlay);
                imagesContainer.appendChild(imageDiv);
            });

            // Show or hide Load More button
            if (data.total_pages === pageNo) {
                loadMoreBtn.style.display = "none";
            } else {
                loadMoreBtn.style.display = "block";
            }

        } else {
            imagesContainer.innerHTML = `<h2>No image found.</h2>`;
            loadMoreBtn.style.display = "none";
        }
    } catch (error) {
        console.error(error);
        imagesContainer.innerHTML = `<h2>Failed to fetch images. Please try again later.</h2>`;
        loadMoreBtn.style.display = "none";
    }
};

// Handle search submit
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();

    if (query !== '') {
        currentQuery = query;
        page = 1;
        fetchImages(query, page);
    } else {
        imagesContainer.innerHTML = `<h2>Please enter a search query.</h2>`;
        loadMoreBtn.style.display = "none";
    }
});

// Handle Load More button
loadMoreBtn.addEventListener('click', () => {
    page++;
    fetchImages(currentQuery, page);
});
