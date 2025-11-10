const noms = ["Ange", "Ephraim", "Lina"];

const phrase  = noms.slice(0,-1).join(",") + " et " + noms[noms.length -1] + " sont presents";
//slice method , which is function that allows me to extract a portion of array
// parameters of slice method (0, -1)
// it starts at first element until -1 which is last element

console.log(phrase);//Ange,Ephraim et Lina sont presents
