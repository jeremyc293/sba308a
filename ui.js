export function displayDogs(dogs, gallery) {
  gallery.textContent = "";

  dogs.forEach(dog => {
    const card = document.createElement("div");
    card.classList.add("card");

    const image = document.createElement("img");
    image.src = dog.url;

    card.appendChild(image);

    if (dog.breeds && dog.breeds.length > 0) {
      const breed = document.createElement("h3");
      breed.textContent = dog.breeds[0].name;
      card.appendChild(breed);
    }

    gallery.appendChild(card);
  });
}
