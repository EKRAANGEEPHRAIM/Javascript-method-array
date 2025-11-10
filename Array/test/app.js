// var personne = new Object();
// personne.name = "Ekra";
// personne.age = 25;
// personne.work = "Software Engineer";
// personne.presentation  = () => {
//     return `My ${this.name} , i have ${this.age} old , and I am ${this.work}`;
// }; the function cannot create this method

// the good way

var personne = new Object();
personne.name = "Ekra";
personne.age = 25;
personne.work = "Software Engineer";

personne.presentation = function() {
  return `My name is ${this.name}, I am ${this.age} years old, and I am a ${this.work}.`;
};

console.log(personne.presentation());

