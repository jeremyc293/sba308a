import { getDogs, getBreeds, searchBreed } from "./api.js";
import { displayDogs } from "./ui.js";

const gallery = document.querySelector("#gallery");
const breedSelect = document.querySelector("#breedSelect");
const searchBtn = document.querySelector("#searchBtn");
const nextBtn = document.querySelector("#nextBtn");

let page = 0;

async function loadBreeds() {
  const breeds = await getBreeds();

  breeds.forEach(breed => {
    const option = document.createElement("option");
    option.value = breed.id;
    option.textContent = breed.name;
    breedSelect.appendChild(option);
  });
}

async function loadDogs() {
  gallery.textContent = "Loading dogs...";

  const dogs = await getDogs(page);

  displayDogs(dogs, gallery);
}

searchBtn.addEventListener("click", async () => {
  const dogs = await searchBreed(breedSelect.value);
  displayDogs(dogs, gallery);
});

nextBtn.addEventListener("click", () => {
  page++;
  loadDogs();
});

loadBreeds();
loadDogs();
