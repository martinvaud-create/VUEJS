//4.1 Découverte

const [a, b, c] = [1, 2, 3, 4];
console.log(a);
console.log(b);
console.log(c)

//console.log(d); ici on a une key [a] et la valeur 1

const {first, last,age} = {first: 'Paul', last: 'Henta', age: 35};
console.log(first);
console.log(last);

//4.2 Application

console.log(data);
console.log(age)


 Object.keys(data).forEach(index => {
    
const reponsetexte = data[index].texte
const reponsedebut = data[index].dateDebut
const reponsefin = data[index].dateFin

   console.log(reponsetexte + reponsedebut + reponsefin)
  

 });
