/**
 * @author Brayden Thistle
 * @version 1.0.0
 * @date 2025-12-26
 * @fileoverview this program calculate the total of someones vehicle with the options they've been given.
 */

//variables
let totalcost = 25000;

const seats = prompt("Would you like heated seats for an extra $500?");
const warranty = prompt("Do you want a 5 year warranty on the vehicle for an extra $2500?");
const navigation = prompt("Do you want a navigation system for $1000 more?");
const mats = prompt("Do you want floor mats for another $500?");

//if else statement
if (seats == "Yes" || "yes") {
  totalcost += 500
}

if (warranty == "Yes" || "yes") {
  totalcost += 2500
}

if (navigation == "Yes" || "yes") {
  totalcost += 1000
}

if (mats == "Yes" || "yes") {
  totalcost += 500
}
//total with tax included
const tax = (totalcost * 0.13) + totalcost
//output
console.log(`The total cost of the vehicle is $${tax}`);

console.log("\nDone.");