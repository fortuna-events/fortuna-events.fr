import "./style.css";

import { createIcons, icons } from "lucide";

function updateIcons() {
  createIcons({
    icons,
    nameAttr: "icon",
    attrs: {
      width: "1.1em",
      height: "1.1em",
    },
  });
}

function getPhrase(noun, adj) {
  if (noun.endsWith("")) {
    return `${noun.replace("", "")} ${adj[1]}`;
  }
  return `${noun} ${adj[0]}`;
}

function randomElement(arr, last) {
  let result;

  do {
    result = arr[Math.floor(Math.random() * arr.length)];
  } while (result === last);

  return result;
}

const ICONS = [
  "sword",
  "search",
  "bone",
  "castle",
  "swords",
  "trophy",
  "shield",
  "book-open",
  "scroll-text",
  "sparkles",
  "wand",
  "signpost-big",
  "bow-arrow",
];

const NOUNS = [
  "quête",
  "enquête",
  "énigme",
  "aventure",
  "affaire",
  "expédition",
  "épreuve",
  "odyssée",
];

const ADJ = [
  "épique",
  "fascinante",
  "magique",
  "ésotérique",
  "étrange",
  "occulte",
  "obscure",
  "profonde",
  "inattendue",
  "incroyable",
  "insolite",
  "rocambolesque",
  "fantastique",
];

updateIcons();

const randText = document.getElementById("randText");
const randIcon = document.getElementById("randIcon");

let lastNoun = "quête";
let lastAdj = "épique";
let lastIcon = "sword";

setInterval(() => {
  lastNoun = randomElement(NOUNS, lastNoun);
  lastAdj = randomElement(ADJ, lastAdj);
  lastIcon = randomElement(ICONS, lastIcon);
  randText.innerText = `${lastNoun} ${lastAdj}`;
  randIcon.innerHTML = `<i icon="${lastIcon}"></i>`;
  updateIcons();
}, 1000);
