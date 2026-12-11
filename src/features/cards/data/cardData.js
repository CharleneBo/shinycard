// cardData.js (in a new file, or directly in App.jsx)
import cheep from '../../../assets/artworks/cheep.png';
import cat from '../../../assets/artworks/magiccat.png';
import shinyGif from '../../../assets/effects/shiny.gif';
import sparkleGif from '../../../assets/effects/sparkle.gif'

export const cardData = [
  {
    image: cheep,
    texts: ["Cheep Cheep", "Cheep Cheep", "Cheep Cheep"],
    backgroundImage: shinyGif,
    borderStyle: "",
  },
  {
    image: cat,
    texts: ["Eow eow eow", "Eow eow eow"],
    backgroundImage: sparkleGif,
    borderStyle: "",
  },
];
