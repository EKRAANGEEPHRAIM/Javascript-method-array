let names = [
    "ange","prince ", "junior","maryse","osee"
]

names.push("Lobe");
names.unshift("Tom");

 let inclus =names.includes("Ange"); // to check if an element exist in my array
console.log(inclus);

// on depending camelCase
// const recherche = "Ange";
// let included = names.some(function(name){
// return name.toLowerCase() === recherche.toLowerCase() 
// });

// console.log(included);



let spot = names.indexOf("junior");// to find the index of element in my array
console.log(spot);// log

let revers = names.reverse(); // to reverse the order of items  in my array
console.log(revers); // log