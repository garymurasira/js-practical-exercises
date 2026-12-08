let duplicates = [1,1,1,3,3,4,8,4,1,1];

function removeDuplicates(arr){
  let unique = [];
  for(let i = 0; i < arr.length; i++){
    let isDuplicate = false;
    for(let j = 0; j < unique.length; j++){
      if(arr[i] === unique[j]){
        isDuplicate = true;
      }
    }
    if(!isDuplicate)[
      unique.push(arr[i])
    ]
  }
  return unique
}

console.log("Duplicates:", duplicates,"\nUnique: ", removeDuplicates(duplicates));