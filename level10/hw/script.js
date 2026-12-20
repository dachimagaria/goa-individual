
// // 1)
// let numbers1 = [12, 5, 23, 8, 41, 16, 9, 30];

// for (let i = 0; i < numbers1.length; i++) {
//   console.log(numbers1[i]);
// }

// for (let i = 0; i < numbers1.length; i++) {
//   if (numbers1[i] > 10) {
//     console.log(numbers1[i]);
//   }
// }

// for (let i = 0; i < numbers1.length; i++) {
//   if (numbers1[i] < 10) {
//     console.log(numbers1[i]);
//   }
// }

// //////////////////////////

// // 2)
// let names = ["Goga", "Nika", "Ana", "Luka", "Mariam", "Data"];

// for (let i = 0; i < names.length; i++) {
//   console.log(names[i]);
// }

// for (let i = 0; i < names.length; i++) {
//   if (names[i].length > 4) {
//     console.log(names[i]);
//   }
// }

// for (let i = 0; i < names.length; i++) {
//   console.log(names[i].toUpperCase());
// }

// //////////////////////////

// // 3)
// let numbers2 = [10, 20, 30, 40, 50, 60];

// for (let i = 0; i < numbers2.length; i++) {
//   numbers2[i] = numbers2[i] + 5;
// }

// console.log(numbers2);

// //////////////////////////

// // 4)
// let numbers3 = [3, 8, 12, 5, 20, 7, 15, 2];
// let evenNumbers = [];

// for (let i = 0; i < numbers3.length; i++) {
//   if (numbers3[i] % 2 === 0) {
//     evenNumbers.push(numbers3[i]);
//   }
// }

// console.log(evenNumbers);

// //////////////////////////

// // 5)
// let i = 1;

// while (i <= 20) {
//   console.log(i);
//   i++;
// }

// i = 1;

// while (i <= 30) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
//   i++;
// }

// i = 50;

// while (i >= 1) {
//   console.log(i);
//   i--;
// }

// //////////////////////////

// // 6)
// let sum = 0;
// let j = 1;

// while (j <= 10) {
//   sum += j;
//   j++;
// }

// console.log(sum);

// //////////////////////////

// // 7)
// let result = 1;
// let k = 1;

// while (k <= 5) {
//   result *= k;
//   k++;
// }

// console.log(result);

// //////////////////////////

// // 8)
// let count = 10;

// while (count >= 0) {
//   console.log(count);
//   count--;
// }

// //////////////////////////

// // 9)
// let fruits = ["Apple", "Banana", "Orange", "Kiwi", "Mango"];
// let a = 0;

// while (a < fruits.length) {
//   console.log(fruits[a], a);
//   a++;
// }

// console.log(fruits.length);

// //////////////////////////

// // 10)
// let numbers4 = [10, 20, 5, 15, 30, 40];
// let total = 0;
// let b = 0;

// while (b < numbers4.length) {
//   total += numbers4[b];
//   b++;
// }

// let average = total / numbers4.length;

// console.log(total);
// console.log(average);

// //////////////////////////

// // 11)
// let numbers5 = [4, 15, 22, 7, 30, 11, 18, 3];
// let bigNumbers = [];
// let c = 0;

// while (c < numbers5.length) {
//   if (numbers5[c] > 10) {
//     bigNumbers.push(numbers5[c]);
//   }
//   c++;
// }

// console.log(numbers5);
// console.log(bigNumbers);

// //////////////////////////

// // 12)
// let products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Phone"];
// let prices = [1500, 50, 120, 800, 2000];

// let d = 0;
// let maxPrice = prices[0];
// let minPrice = prices[0];
// let totalPrice = 0;

// while (d < products.length) {
//   console.log(products[d], prices[d]);

//   if (prices[d] > maxPrice) {
//     maxPrice = prices[d];
//   }

//   if (prices[d] < minPrice) {
//     minPrice = prices[d];
//   }

//   totalPrice += prices[d];
//   d++;
// }

// console.log("ყველაზე ძვირი:", maxPrice);
// console.log("ყველაზე იაფი:", minPrice);
// console.log("საერთო ღირებულება:", totalPrice);

// //////////////////////////

// // 13)
// let numbers6 = [12, 5, 30, 7, 45, 18, 2, 60, 9, 25];

// for (let i = 0; i < numbers6.length; i++) {
//   console.log(numbers6[i]);
// }

// let e = 0;

// while (e < numbers6.length) {
//   if (numbers6[e] > 20) {
//     console.log(numbers6[e]);
//   }
//   e++;
// }

// let evenNumbers2 = [];
// let f = 0;

// while (f < numbers6.length) {
//   if (numbers6[f] % 2 === 0) {
//     evenNumbers2.push(numbers6[f]);
//   }
//   f++;
// }

// console.log(evenNumbers2);

// let evenSum = 0;
// let g = 0;

// while (g < evenNumbers2.length) {
//   evenSum += evenNumbers2[g];
//   g++;
// }

// console.log(evenSum);
