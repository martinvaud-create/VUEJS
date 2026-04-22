//3.1 Object.keys

const bus = {
    vehicle: 'Urbanway CNG 12',
    id: 3221,
    line: 'C6',
    paint: 'chrono',
    garage: {
        name: 'Sassenage',
        place: '47'
    },
    equipments: ['sae', 'tft', 'speech']
};

//3.2 Object.values

console.dir(bus);
//console.log(Object.values('testst.id'));
// console.log(Object.entries(data));


// Object.keys(data).forEach(index => {
//     console.log(data[index].texte)

// Object.keys(data).forEach(index => {
//     console.log(data[index].texte)

// });


function afficherClesValeurs(obj, prefixe = '') {
  for (let cle in obj) {
    if (obj.hasOwnProperty(cle)) {
      let valeur = obj[cle];
      let chemin = prefixe ? `${prefixe}.${cle}` : cle;
      
      if (typeof valeur === 'object' && valeur !== null) {
        // Appel récursif pour les sous-objets
        afficherClesValeurs(valeur, chemin);
      } else {
        // Affichage de la valeur primitive
        console.log(`${chemin} => ${valeur}`);
      }
    }
  }
}

// Exemple d'utilisation
const monJson = {
  "nom": "Alice",
  "adresse": {
    "ville": "Paris",
    "coordonnees": { "x": 48, "y": 2 }
  }
};

afficherClesValeurs(monJson);  