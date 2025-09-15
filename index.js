const characterBar = document.getElementById("character-bar");
const animalImage = document.getElementById("animal-image");
const animalName = document.getElementById("animal-name");
const voteCount = document.getElementById("vote-count");
const voteButton = document.getElementById("vote-button");
const resetButton = document.getElementById("reset-button");

let currentAnimal = null;

// Fetch and display all animal names
fetch("http://localhost:3000/characters")
  .then((res) => res.json())
  .then((characters) => {
    characters.forEach(renderAnimalName);
  });

function renderAnimalName(character) {
  const li = document.createElement("li");
  li.textContent = character.name;
  li.addEventListener("click", () => {
    showAnimalDetails(character);
  });
  characterBar.appendChild(li);
}

function showAnimalDetails(character) {
  currentAnimal = character;
  animalImage.src = character.image;
  animalName.textContent = character.name;
  voteCount.textContent = character.votes;
}

// Voting functionality
voteButton.addEventListener("click", () => {
  if (currentAnimal) {
    currentAnimal.votes++;
    voteCount.textContent = currentAnimal.votes;
  }
});

// Reset votes to 0
resetButton.addEventListener("click", () => {
  if (currentAnimal) {
    currentAnimal.votes = 0;
    voteCount.textContent = 0;
  }
});
