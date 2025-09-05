// * type-1
// function inchTofeet(inch) {
//     const feet = inch / 12;
//     return feet;
// }
// const height = inchTofeet(53);
// console.log(height.toFixed(1));

// * type-2
// function inchTofeet(inch) {
//     const feetFraction = inch / 12;
//     const feetNumber = parseInt(feetFraction)
//     const inchs = inch % 12;
//     const result = feetNumber + ' feet ' + inchs + ' inch'
//     return result;
// }
// const input = inchTofeet(64);
// console.log(input);

// * type-3
// function isLipYear(year) {
//     if (year % 100 !== 0 && year % 4 === 0 ) {
//         return true;
//     }
//     else if (year % 400 === 0 && year % 100 === 0) {
//         return true;
//     } else {
//         return false;
//     }
// }
// const lipYear = isLipYear(2020)
// console.log(lipYear);

// * type-4
// const numbers = [23, 44, 51, 34, 46, 67,34];
// const oddNumbers = [];

// function oddAverage (numbers){
//     // console.log(numbers);
//     for (const num of numbers) {
//         // console.log(num);
//         if(num % 2 ===0){
//         // console.log(num);
//         oddNumbers.push(num)
//     }
//     }
//     let sum = 0;
//     for (const odd of oddNumbers) {
//         // console.log(odd);
//         sum = sum + odd;
//     }
//     const avg = sum / oddNumbers.length;
//     // console.log(avg);
//     return avg;
// }
// const result = oddAverage(numbers)
// console.log(parseInt(result));

// for (var i = 0; i < 5; i++) {
//     setTimeout(function () {
//     console.log(i);
// }, 100);
// }
let money = 'null';
console.log(typeof null);
