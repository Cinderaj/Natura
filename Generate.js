// Get references to HTML elements where we'll display stuff
const animal = document.getElementById('Animal');
const gender = document.getElementById('Gender');
const personality = document.getElementById('Personality');
const timePeriod = document.getElementById('Time');
const home = document.getElementById('Location');
const style = document.getElementById('Style');
const magic = document.getElementById('Magic');
const button = document.getElementById('Generate');

// Store stuff in here
let oc = [];

// Fetch from the JSON file
const doc = "randomOC.json"
fetch(doc)
    .then(res => res.json()) 
    .then(data => {oc = data
         showRandom()
    })
    .catch(err => { 
        animal.textContent = 'Could not load.';
        gender.textContent = 'Could not load.';
        personality.textContent = 'Could not load.';
        timePeriod.textContent = 'Could not load.';
        home.textContent = 'Could not load.';
        style.textContent = 'Could not load.';
        magic.textContent = 'Could not load.';
        console.error(err);
    });

function showRandom() {
if (oc.length == 0)
    {return}
    // Pick a random index between 0 and length of array
    const randomAnimal = Math.floor(Math.random() * oc[0].animal.length);
    const randomGender = Math.floor(Math.random() * oc[4].gender.length);
    const randomPersonalityG1 = Math.floor(Math.random() * oc[1].personalityG.length);
    const randomPersonalityG2 = Math.floor(Math.random() * oc[1].personalityG.length);
    const randomPersonalityG3 = Math.floor(Math.random() * oc[1].personalityG.length);
    const randomPersonalityB1 = Math.floor(Math.random() * oc[2].personalityB.length);
    const randomPersonalityB2 = Math.floor(Math.random() * oc[2].personalityB.length);
    const randomPersonalityB3 = Math.floor(Math.random() * oc[2].personalityB.length);
    const randomTime = Math.floor(Math.random() * oc[6].timePeriod.length);
    const randomLocation = Math.floor(Math.random() * oc[5].home.length);
    const randomStyle = Math.floor(Math.random() * oc[3].style.length);
    const randomMagic = Math.floor(Math.random() * oc[7].magic.length);

    // Get the object from the array
    const a = oc[0].animal[randomAnimal];
    const g = oc[4].gender[randomGender];
    const pG1 = oc[1].personalityG[randomPersonalityG1];
    const pG2 = oc[1].personalityG[randomPersonalityG2];
    const pG3 = oc[1].personalityG[randomPersonalityG3];
    const pB1 = oc[2].personalityB[randomPersonalityB1];
    const pB2 = oc[2].personalityB[randomPersonalityB2];
    const pB3 = oc[2].personalityB[randomPersonalityB3];
    const t = oc[6].timePeriod[randomTime];
    const l = oc[5].home[randomLocation];
    const s = oc[3].style[randomStyle];
    const m = oc[7].magic[randomMagic];

    // Update the page
    animal.textContent = a;
    gender.textContent = g;
    personality.textContent = pG1 + ", " + pG2 + ", " + pG3 + ", " + pB1 + ", " + pB2 + ", " + pB3;
    timePeriod.textContent = t;
    home.textContent = l;
    style.textContent = s;
    magic.textContent = m;

}

button.addEventListener("click", showRandom)