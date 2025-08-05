//     1. Swap Two Variables
// two containers , each container has a heading and element that will be used in swapping 
const firstContainer = document.createElement("div");
firstContainer.style.margin = "10px";

const firstheadingA=document.createElement("h2");
firstheadingA.textContent="First Product"

const prodA = document.createElement("div");

prodA.id = "ProA";
prodA.textContent = " APPLE LAPTOP";
prodA.style.padding = "10px";
prodA.style.border = "1px solid green";

firstContainer.appendChild(firstheadingA);
firstContainer.appendChild(prodA);

const secondContainer = document.createElement("div");
secondContainer.style.margin = "10px";

const secondheading=document.createElement("h2");
secondheading.textContent="second Product"
const prodB = document.createElement("div");

prodB.id = "ProB";
prodB.textContent = "LENOVO LAPTOP";
prodB.style.padding = "10px";
prodB.style.border = "1px solid green";

secondContainer.appendChild(secondheading);
secondContainer.appendChild(prodB);



const btn = document.createElement("button");
btn.textContent = "Swap The Products";
btn.style.margin = "10px";
btn.style.padding = "10px";



document.body.appendChild(firstContainer);
document.body.appendChild(secondContainer);
document.body.appendChild(btn);



btn.addEventListener("click", function () {

  const temp = prodA.textContent;
  prodA.textContent = prodB.textContent;
  prodB.textContent = temp;
});

//END OF 1. Swap Two Variables



//2. Check if a Number is Odd or Even


function Assignfun(ticketNumber) {
  if (ticketNumber % 2 === 0) {
    return "Section A"; 
  } else {
    return "Section B"; 
  }
};

const ticket1 = 200;
const ticket2 = 15;

console.log( `Ticket ${ticket1} goes to ${Assignfun(ticket1)}`);
console.log(`Ticket ${ticket2} goes to ${Assignfun(ticket2)}`);


//additional iputing a number 
 const inputnum = prompt("Enter your ticket number here:");

// Convert the input to a number
const ticketNumber = parseInt(inputnum);

if (!isNaN(ticketNumber)) {
  const result = Assignfun(ticketNumber);
  alert(`Ticket ${ticketNumber} goes to ${result}`);
} else {
  alert("Invalid input.this isn't a number, Please enter a valid number.");
}

// END OF 2. Check if a Number is Odd or Even



// 3. Factorial of a Number


const num = 4;

// Check if input is a valid non-negative integer
if ( num >= 0) {
  let factorial = 1;

  // Loop to calculate factorial
  for (let l = 2; i <= num; l++) {
    factorial *= l;
  }

  console.log(`You can create ${factorial} different workout sequences.`);
} else {
  console.log("enter a valid non-negative number.");
}

//end of 3. Factorial of a Number



//4. Palindrome Check

const anything="man";
function isPalindromefun(anything) {
  const forward = anything.toLowerCase().replace(/[^a-z0-9]/g, "");//
  const backward = forward.split("").reverse().join("");
  return forward === backward;
}

console.log(isPalindromefun(anything)); // false

//end of 4. Palindrome Check 



//5. Find the Largest of Three Numbers

const Asales = 12000;
const Bsales = 18700;
const Csales  = 15400;

function LargestSaleFun(a, b, c) {
  if (a >= b && a >= c) {
    return ` A has the highest sales: $${a}`;
  } else if (b >= a && b >= c) {
    return ` B has the highest sales: $${b}`;
  } else {
    return `C has the highest sales: $${c}`;
  }
}
console.log(LargestSaleFun(Asales, Bsales, Csales));

// end of 5. Find the Largest of Three Numbers


//6. Fibonacci Sequence


function fibonaccigeneration(l){
const Fib=[0,1]
for (let r=2;r<l;r++){
   Fib[r]=Fib[r-1]+Fib[r-2];
}
console.log(Fib);

}

console.log(fibonaccigeneration(10));
//END OF 6. Fibonacci Sequence


//7. Sum of Digits

function sumfun(number) {

  const digits = number.toString();

  let sum = 0;

  for (let g = 0; g < digits.length; g++) {
    
    sum += parseInt(digits[g], 10);
  }

  return sum;
}
const number = 65;
console.log(`rewards for  ${number} is: ${sumfun(number)}`);



//end of 7. Sum of Digits



//8. Check Prime Number
function Primefun(num) {
  
  if (num <= 1) return false;

  // Check for divisibility from 2 to √num
  for (let n = 2; n <= Math.sqrt(num); n++) {
    if (num % n === 0) return false;
  }

  return true; //it's prime
}


const num = 20;
if (Primefun(num)) {
  console.log(`${num} is a (prime).`);
} else {
  console.log(`${num} is NOT a (prime).`);
}


//end of 8. Check Prime Number




//9. Reverse a String

const anything="qusai";
function reversefun(any) {
  return any.split("").reverse().join("");
}

console.log(reversefun(anything)); 



//end of 9. Reverse a String




//10. Find the Factorial of a Number Using a Loop

function factfun(p) 
{
  let res = 1;
  for (let y = 2; y <= p; y++) {
    res *= y;
  }
  return res;
}
const num = 4;
console.log(`Factorial of ${num} is: ${factfun(num)}`);



// end of 10. Find the Factorial of a Number Using a Loop




//11. Find the GCD of Two Numbers


//finding factors 
function PrimeFactorsfun(j) {
  const factors = [];
  let divisor = 2;
  while (j >= 2) {
    if (j % divisor === 0) {
      factors.push(divisor);
      j = j / divisor;
    } else {
      divisor++;
    }
  }
  return factors;
}


function gcdByPrimeFactors(a, b) {
  const factA = PrimeFactorsfun(a);
  const factB = PrimeFactorsfun(b);
  const common = [];

  factA.forEach((factors) => {
    const index = factB.indexOf(factors);
    if (index !== -1) {
      common.push(factors);
      factB.splice(index, 1); // remove so it's not reused
    }
  });

  return common.reduce((product, val) => product * val, 1);
}

const num1=5;
const num2=10;
console.log(`GCD (Prime Factorization) of ${num1} and ${num2} is: ${gcdByPrimeFactors(num1, num2)}`);

//end of 11.Find the GCD of Two Numbers



//12. Check if a Number is Perfect
function Divisorsfun(l) {
  const divisors = [];
  for (let s = 1; s <= Math.floor(l / 2); s++) {
    if (l % s === 0) divisors.push(s);
  }
  return divisors;
}


function Perfectfun(h) {
  const divisors = Divisorsfun(h);
  const sum = divisors.reduce((a, b) => a + b, 0);
  return sum === h;
}

const r = 28;
console.log(`${r} divisors ${Divisorsfun(r) }`);

console.log(`${r} is ${Perfectfun(r) ? "" : "not "}a perfect number.`);

//end of 12. Check if a Number is Perfect





//13. Find the LCM of Two Numbers



//LCM(A,B)=(A*B)/GCD(A,B)
//finding factors 
function PrimeFactorsfun(j) {
  const factors = [];
  let divisor = 2;
  while (j >= 2) {
    if (j % divisor === 0) {
      factors.push(divisor);
      j = j / divisor;
    } else {
      divisor++;
    }
  }
  return factors;
}


function gcdByPrimeFactors(a, b) {
  const factA = PrimeFactorsfun(a);
  const factB = PrimeFactorsfun(b);
  const common = [];

  factA.forEach((factors) => {
    const index = factB.indexOf(factors);
    if (index !== -1) {
      common.push(factors);
      factB.splice(index, 1); // remove so it's not reused
    }
  });

  return common.reduce((product, val) => product * val, 1);
}




function LCM(a, b) {
  return Math.abs(a * b) / gcdByPrimeFactors(a, b);
}





const num1=10;
const num2=20;
console.log(`LCM of ${num1} and ${num2} is: ${LCM(num1, num2)} minutes`);




//end of 13. Find the LCM of Two Numbers




//14. Remove Duplicates from an Array

function RemoveDuplicate(numBarrY) {
  const DupNumBarray = [];
  for (let k = 0; k < numBarrY.length; k++) {
    if (!DupNumBarray.includes(numBarrY[k])) {
      DupNumBarray.push(numBarrY[k]);
    }
  }
  return DupNumBarray;
}

const phoneNum = [7888, 7888, 7966, 7899, 7756];
console.log(RemoveDuplicate(phoneNum)); 

// END OF 14. Remove Duplicates from an Array




// 15. Sum of Elements in an Array


function Totalpricefun(cartItems) {
  let total = 0;
  for (let s = 0; s < cartItems.length; s++) {
    total += cartItems[s];
  }
  return total;
}


const CartPrices = [10.99, 5.5213, 3.25, 20.00];
console.log(`Total price is : $${Totalpricefun(CartPrices).toFixed(2)}`);//rounding 
console.log(`Total price is : $${Totalpricefun(CartPrices)}`);// without rounding

// END OF 15. Sum of Elements in an Array




// 16. Find the Maximum Number in an Array


function maxStepNumb(steps){
 let tempMax=steps[0]
for (let r=1 ; r<steps.length ;r++){

if(steps[r]>tempMax){
    tempMax=steps[r];
}

}
return tempMax;
}


const week1steps = [100, 450, 2, 90, 21,87];
console.log(`Maximum number is: ${maxStepNumb(week1steps)}`);

// end of 16. Find the Maximum Number in an Array







// 17. Find the Minimum Number in an Array



function minNumb(u){
 let tempmin=u[0]
for (let r=1 ; r<u.length ;r++){

if(u[r]<tempmin){
    tempmin=u[r];
}

}
return tempmin;
}


const array1 = [100, 450, 2, 90, 21,87];
console.log(`minimum number is: ${minNumb(array1)}`);





// end of 17. Find the Minimum Number in an Array







//18. Find the Common Elements Between Two Arrays

function Commonarryfun(A, B) {
  const common = [];

  for (let a = 0; a< A.length; a++) {
    if (B.includes(A[a]) && !common.includes(A[a])) {
      common.push(A[a]);
    }
  }

  return common;
}


const fA = ["john", "moh", "john","zaid"];
 const fB = ["john", "ali", "zaid"];

console.log("Common names:", Commonarryfun(fA, fB));



// end of 18. Find the Common Elements Between Two Arrays






//19. Count the Occurrences of a Value in an Array


function counter(arry1, ID) {
  let count = 0;
  for (let t = 0; t< arry1.length; t++) {
    if (arry1[t] === ID) {
      count++;
    }
  }
  return count;
}

const ids = [102, 33, 102, 103, 102, 205, 101, 303, 101, 205, 404, 102];
const ID = 102;
const count = counter(ids, ID);

console.log(`Product ID ${ID} appeared ${count} .`);

// end of 19. Count the Occurrences of a Value in an Array




//20. Find the Index of an Element in an Array

function SongIndexfun(Array, Title) {
  return Array.indexOf(Title);
}
const wer = ["YOU", "Lamp", "jg", "no"];
const qww = "WHY";

const index = SongIndexfun(wer, qww);

if (index !== -1) {
  console.log(`The song "${qww}" is at index ${index}.`);
} else {
  console.log(`The song "${qww}" was not found in the playlist.`);
}

// end of 20. Find the Index of an Element in an Array



//21. Sort an Array in Ascending Order



const deadlines = ["2025-08-20", "2025-08-01", "2025-07-30"];

function dATEsort(dates) {
  return dates.sort((a, b) => new Date(a) - new Date(b));
}

const sortedDates = dATEsort(deadlines);
console.log("Sorted date deadlines:", sortedDates);

// end of 21. Sort an Array in Ascending Order






//22. Convert a String to an Array



function stringToArrayfun(strings) {
  return strings.split("");  // Split into individual characters
}

const stringr = "cars";
const chArray = stringToArrayfun(stringr);

console.log(chArray);

// end of 22. Convert a String to an Array






//23. Join an Array into a String


function arrayToString(y) {
  return y.join(""); 
}
const data = ['W', 'e', 'l', 'c', 'o', 'm', 'e'];
const message = arrayToString(data);

console.log(message);



// end of 23. Join an Array into a String







//24. Find the Length of a String



function bioLengthChecker(arr) {
  return arr.replace(/\s/g, "").length;
}

// Example:
const userBio = "frontend development!";
const length = bioLengthChecker(userBio);

console.log(`length: ${length} characters`);


// end of 24. Find the Length of a String






//25. Convert a String to Uppercase


function UppercaseConvertfun(data) {
  return data.toUpperCase();
}


const message = "hello everyone";
const uppercase = UppercaseConvertfun(message);
console.log(uppercase); 

// end of 25. Convert a String to Uppercase








//26. Convert a String to Lowercase


function LcaseConvertfun(data) {
  return data.toLowerCase();
}


const message = "HELLO everyone";
const  Lrcase= LcaseConvertfun(message);
console.log(Lrcase); 




//26. Convert a String to Lowercase



//27. Check if a String Contains a Substring
const badWords = ["bad", "mo", "jo", "short"];

function Bannedwordscheckfun(data, badWords) {
  return badWords.some(word =>
    data.toLowerCase().includes(word.toLowerCase())
  );
}

const message = "This contains an Offensive opinion jo .";

if (Bannedwordscheckfun(message, badWords)) {
  console.log(" Contains banned content.");
} else {
  console.log(" Content is clean.");
}




 
// END OF 27. Check if a String Contains a Substring







//28. Remove Whitespace from a String


function trimfun(data) {
  return data.trim();
}

const message="     Hello world       ";
console.log(trimfun(message)); //no space 
console.log(message);//with space in start and end 

//end of 28. Remove Whitespace from a String





//29. Get the Character at a Specific Index in a String


function findcharatiNDEX(DATA, index) {
  return DATA.charAt(index);
}

const message="hello"
console.log(findcharatiNDEX(message,4));

//end of 29. Get the Character at a Specific Index in a String



//30. Check if a String Starts with a Specific Substring


function firstwordfun(data, word) {
  return data.startsWith(word);
}

const message ="good pepole passed through here";


console.log(firstwordfun(message,"good"));
//end of 30. Check if a String Starts with a Specific Substring



//31. Check if a String Ends with a Specific Substring



function lastwordfun(data, word) {
  return data.endsWith(word);
}

const message ="good pepole passed through here";


console.log(lastwordfun(message,"here"));


//end of 31. Check if a String Ends with a Specific Substring




//32. Extract a Substring from a String



function firstcharfunc(message, datalength) {
  return message.substring(0, datalength);
}
const mm="hello world"
console.log(firstcharfunc(mm,5));

//end of 32. Extract a Substring from a String









//33. Create a Countdown Timer

function Countdownfun(from) {
  let timeremain = from;

  const interval = setInterval(() => {
    
    console.log(`${timeremain} seconds left`);
    timeremain--;

    if (timeremain < 0) {
      clearInterval(interval);
      console.log("duration ended 0");
    }
  }, 1000);
}
 
Countdownfun(20);
//end of 33. Create a Countdown Timer





//34. Random Number Between Two Values


function RandomGENfun(minvalue, maxvalue) {
  return Math.floor(Math.random() * (maxvalue - minvalue + 1)) + minvalue;
}

const range = RandomGENfun(2, 20);
console.log(` your random number is ${range}`);
//end of 34. Random Number Between Two Values




//35. Convert a Number to a String


function numToString(num) {
  return String(num);
}
const nu = 3335;

console.log(numToString(nu));
//end of 35. Convert a Number to a String



//36. Convert a String to a Number




function stringToNumfun(data) {
  return Number(data);
}
const u = "48933888"; 
console.log(stringToNumfun(u)) ;

//end of 36. Convert a String to a Number


//37. Get the Current Date and Time



function DateTimefun() {
  const time = new Date();
  return time.toLocaleString(); 
}

console.log(DateTimefun());

//end of 37. Get the Current Date and Time



//38. Get the Day of the Week



function DayFUN() {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const today = new Date();
  return days[today.getDay()];
}
console.log(DayFUN());

//end of 38. Get the Day of the Week





//39. Check if an Array Contains a Specific Element


function containsfun(tt, element) {
  return tt.includes(element);
}
const qq=["a","b","c"]

console.log(containsfun(qq,"a"));
//end of 39. Check if an Array Contains a Specific Element



//40. Find the Length of an Array


function Lengthfun(yy) {
  return yy.length;
}
const sa= ["A1", "B2", "C4", "D5"];
console.log(Lengthfun(sa));
//end of 40. Find the Length of an Array

