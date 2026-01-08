const fruits = [
    "Abricot", "Ananas", "Avocat", "Banane", "Cassis", "Cerise", 
    "Citron", "Clémentine", "Coing", "Datte", "Figue", "Fraise", 
    "Framboise", "Fruit de la passion", "Grenade", "Groseille", 
    "Kiwi", "Litchi", "Mandarine", "Mangue", "Melon", "Mirabelle", 
    "Mûre", "Myrtille", "Nectarine", "Noisette", "Noix", "Orange", 
    "Pamplemousse", "Papaye", "Pastèque", "Pêche", "Poire", "Pomme", "Prune"
];

const searchInput = document.getElementById('search-input');
const suggestionsList = document.getElementById('suggestions');

searchInput.addEventListener('input', () => {
    const inputVal = searchInput.value.trim().toLowerCase();
    suggestionsList.innerHTML = '';
    if (inputVal.length > 0) {
        const matches = fruits.filter(fruit => 
            fruit.toLowerCase().includes(inputVal)
        );

        if (matches.length > 0) {
            renderSuggestions(matches, inputVal);
        } else {
            suggestionsList.style.display = 'none';
        }
    } else {
        suggestionsList.style.display = 'none';
    }
});

function renderSuggestions(matches, query) {
    matches.forEach(item => {
        const li = document.createElement('li');
        li.classList.add('suggestion-item');
        const startIndex = item.toLowerCase().indexOf(query);
        const part1 = item.substring(0, startIndex);
        const part2 = item.substring(startIndex, startIndex + query.length);
        const part3 = item.substring(startIndex + query.length);
        li.innerHTML = `${part1}<strong>${part2}</strong>${part3}`;
        li.addEventListener('click', () => {
            searchInput.value = item;
            suggestionsList.style.display = 'none';
        });

        suggestionsList.appendChild(li);
    });

    suggestionsList.style.display = 'block';
}
document.addEventListener('click', (event) => {
    if (!event.target.closest('.autocomplete-container')) {
        suggestionsList.style.display = 'none';
    }
});