// let a = "Aryo";
// let b = "Prasetya";

// let tmp = "";
// tmp = a;
// a = b;
// b = tmp;

// console.log(b, a);

// const array = [7, 6, 9, 10, 13, 11];
// const array2 = [1, 2, 3, 4];

// array.sort(
//     function(a, b){
//         return a - b
//     }
// );
// let hilang = [];

// for (let i = 0; i < array.length-1; i++){
//     if(array[i]+1 !== array[i+1]){
//         hilang.push (array[i]+1);
//     }
// }

// let gabung_array = array2.concat(array);
// console.log(gabung_array);


// function checkObj(obj, checkProp) {
//   // Only change code below this line
//   if (obj.hasOwnProperty(checkProp)) {
//     return obj[checkProp];
//   } else {
//     return "Not Found";
//   }
//   // Only change code above this line
// }

// let tinggi = 5;

// for (let i = tinggi; i >= 1; i--) {
//     let baris = "";

//     for (let j = 1; j <= i; j++) {
//         baris += "*";
//     }

//     for (let k = 1; k <= (2 * (tinggi - i)); k++) {
//         baris += " ";
//     }

//     for (let j = 1; j <= i; j++) {
//         baris += "*";
//     }

//     console.log(baris);
// }

// Setup
const contacts = [
  {
    firstName: "Akira",
    lastName: "Laine",
    number: "0543236543",
    likes: ["Pizza", "Coding", "Brownie Points"],
  },
  {
    firstName: "Harry",
    lastName: "Potter",
    number: "0994372684",
    likes: ["Hogwarts", "Magic", "Hagrid"],
  },
  {
    firstName: "Sherlock",
    lastName: "Holmes",
    number: "0487345643",
    likes: ["Intriguing Cases", "Violin"],
  },
  {
    firstName: "Kristian",
    lastName: "Vos",
    number: "unknown",
    likes: ["JavaScript", "Gaming", "Foxes"],
  },
];

// function lookUpProfile(name, prop) {
//   // Only change code below this line
//   for (let i = 0; i < contacts.length; i++){
//     if (contacts[i].firstName === name){
//       if (contacts[i].hasOwnProperty(prop)){
//       console.log (contacts[i][prop]);
//       } else {
//       console.log("No such property");
//       }
//     } else {
        
//     }
//   }
//   console.log("No such contact");
  
//   // Only change code above this line
// }

// lookUpProfile("Akira", "likes");

// function randomRange(myMin, myMax) {
//   return Math.floor(Math.random() * (myMax - myMin + 1)) + myMin;
// }
// console.log(randomRange(12, 20));

// function convertToInteger(str) {
//   console.log(parseInt(str, 2));
// }

// convertToInteger("10010");

function countdown(n){
  if (n < 1){
    return [];
  } else {
    const countArray = countdown(n-1);
    countArray.unshift(n);
    return countArray;
  }
}
console.log(countdown(10));

function createArray(startNum, endNum, arr = []) {
    if (startNum > endNum) {
        return arr;
    }

    arr.push(startNum);
    return createArray(startNum + 1, endNum, arr);
}

console.log(createArray(1, 5));

console.log(typeof null);  