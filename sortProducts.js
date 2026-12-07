// You are given an array of product objects, 
// each containing a name (string) and a price (number). 
// Your task is to implement 
// a function called sortProducts that sorts the products based on their prices 
// in ascending order.

let sortProducts = (arr) => {
  return arr.sort((a,b) => a.price - b.price)
}

console.log(sortProducts([
  { name: "Laptop", price: 1200 },
  { name: "Mouse", price: 25 },
  { name: "Keyboard", price: 75 },
  { name: "Monitor", price: 300 }
]))