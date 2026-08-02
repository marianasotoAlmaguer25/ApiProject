// Obtener referencias a los elementos del DOM
const container = document.getElementById('data-container');
const fetchBtn = document.getElementById('fetch-btn');
const axiosBtn = document.getElementById('axios-btn');

const API_URL = 'https://rickandmortyapi.com/api/character';


function showCharacters(characters) {
    container.innerHTML = '';
    characters.forEach(character => {
        const card = document.createElement('div');
        card.className = 'character-card';
        card.innerHTML = `
            <img src="${character.image}" alt="${character.name}">
            <h3>${character.name}</h3>
            <p>${character.status} - ${character.species}</p>
        `;
        container.appendChild(card);
    });
}


async function obtainWithFetch() {
    try {
        container.innerHTML = '<p>Loading with fetch...</p>';
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        const data = await response.json();
        showCharacters(data.results);
    } catch (error) {
        console.error('Error with fetch:', error);
        container.innerHTML = `<p style="color:red;">Error con Fetch: ${error.message}</p>`;
    }
}


async function obtainWithAxios() {
    try {
        container.innerHTML = '<p>Loading with axios...</p>';
        const response = await axios.get(API_URL);
        const data = response.data;
        showCharacters(data.results);
    } catch (error) {
        console.error('Error with axios:', error);
        container.innerHTML = `<p style="color:red;">Error con Axios: ${error.message}</p>`;
    }
}


fetchBtn.addEventListener('click', obtainWithFetch);
axiosBtn.addEventListener('click', obtainWithAxios);