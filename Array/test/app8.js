

function removeDuplicates(array){
    let result = [];
    for(let item of array){
        if(!result.includes(item)){
            result.push(item);
        }
    }
    return result;
}

console.log(removeDuplicates([1, 1, 2, 3, 3, 4])); //[ 1, 2, 3, 4 ]