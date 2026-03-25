// src/assets/assets.js

import marvelLogo from "./marvelLogo.png";
import bg1 from "./bg1.jpg";

// Placeholder images
const dummyImage1 = "https://m.media-amazon.com/images/M/MV5BOWYxYjEyYTUtY2FkZC00Y2QwLTk1ZjMtMTAyMTAyMzQ3MDZiXkEyXkFqcGc@._V1_.jpg";
const dummyImage2 = "https://i.pinimg.com/736x/5c/61/6e/5c616e4f504ffafb421606dbc1b3fed8.jpg";
const dummyImage3 = "https://i.pinimg.com/736x/21/a4/1f/21a41fbd960851008b5eb55a71ee04a5.jpg";
const dummyImage4 = "https://i.pinimg.com/736x/91/34/18/9134184df10d9e10b80acd3c71d43cba.jpg";

// Export static assets
export const assets = {
  marvelLogo,
  bg1,
};

// Dummy movie data
export const dummyShowsData = [
  { id: 1, title: "In the Lost Land", image: "https://m.media-amazon.com/images/M/MV5BOWYxYjEyYTUtY2FkZC00Y2QwLTk1ZjMtMTAyMTAyMzQ3MDZiXkEyXkFqcGc@._V1_.jpg"},
  { id: 2, title: "Until Dawn", image: "https://i.pinimg.com/736x/5c/61/6e/5c616e4f504ffafb421606dbc1b3fed8.jpg" },
  { id: 3, title: "Lilo & Stitch", image: "https://i.pinimg.com/736x/21/a4/1f/21a41fbd960851008b5eb55a71ee04a5.jpg" },
  { id: 4, title: "Havoc", image: "https://i.pinimg.com/736x/91/34/18/9134184df10d9e10b80acd3c71d43cba.jpg" },
];