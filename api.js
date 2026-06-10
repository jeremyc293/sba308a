const API_KEY = "live_InzsToIDdnpPoBHWBXxvswirZ9t5eSXwp8P7PwI97BzMfy68HdOwrB6560pVtk9i"

const headers = {
  "x-api-key": API_KEY
};

export async function getBreeds() {
  const response = await fetch(
    "https://api.thedogapi.com/v1/breeds",
    { headers }
  );

  return await response.json();
}

export async function getDogs(page = 0) {
  const response = await fetch(
    `https://api.thedogapi.com/v1/images/search?limit=12&page=${page}`,
    { headers }
  );

  return await response.json();
}

export async function searchBreed(breedId) {
  const response = await fetch(
    `https://api.thedogapi.com/v1/images/search?limit=12&breed_ids=${breedId}`,
    { headers }
  );

  return await response.json();
}
