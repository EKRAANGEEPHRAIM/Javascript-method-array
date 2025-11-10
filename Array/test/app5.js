
//Level 1
// into Uppercase
// const fruits = ["apple", "banana", "kiwi", "strawberry"];

// const majuscule = fruits.map(function(x){
//   return  x.toUpperCase();
// });

// console.log(majuscule);

/**
 * ******************************************************
 */

// var tab = [2, 4, 6, 8];

// var newTab = tab.map(
//     function(x){
//         return x * x ;
//     }
// );

// console.log(newTab);

/**
 * *******************************************************
//  */
// var tab = [1, 2, 3, 4, 5, 6];

// var newTab  = tab.filter(
//     function(x){
//         return x % 2 === 0 ;
//     }
// );

// console.log(newTab);

/**
 * *********************************************
 */

// const tab = [1,2,3,4,25,52,9,30,5,6];

// let max = tab[0]; // first element

// for(let i = 0 ; i < tab.length ; i++) {
//     if(tab[i] > max ){
//          max = tab[i]; // if a number is largest , we replace it.
//     }
// }


// console.log("Le plus grand nombre est : " , max);


// with foreach

const tab = [1,2,3,4,25,52,9,30,5,6];

let max = tab[0];

const newTab = tab.forEach(
    function(x){
      
        if(x > max){
        max = x ;
        }
    }
)

console.log("Le plus grand nombre est :", max);