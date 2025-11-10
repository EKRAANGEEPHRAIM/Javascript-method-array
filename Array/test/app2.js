// put the fisrt letter into uppercase and others letters into lowercase

const fruits = ["apple" , "mango","orange", "strawberry"];

let recherche = fruits.map(function(x) {
    return x.charAt(0).toUpperCase() + x.slice(1);
});

console.log(recherche);


