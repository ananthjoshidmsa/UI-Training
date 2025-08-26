Math -> Mathematical operation
Date -> Date Realated Operation
//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math
//math-> sqrt

//The Math.sqrt() function returns the square root of a number, that is

function sqrt(a, b) {
 return (Math.sqrt((a * a) + (b * b)));
}

console.log(sqrt(3, 4));// expected output: 5
console.log(sqrt(5, 12));// expected output: 13
console.log(sqrt(0, 0));// expected output: 0

//The Math.pow() function returns the base to the exponent power, as in baseexponent.


2^2= 4
console.log(Math.pow(7, 3));// expected output: 343
console.log(Math.pow(4, 0.5));// expected output: 2
console.log(Math.pow(7, -2));// expected output: 0.02040816326530612
console.log(Math.pow(-7, 0.5));// expected output: NaN

/*The static function Math.min() returns the lowest-valued number passed into it,
or NaN if any parameter isn't a number and can't be converted into one.*/

console.log(Math.min(2, 3, 1));// expected output: 1
console.log(Math.min(-2, -3, -1));// expected output: -3


/*The Math.random() function returns a floating-point, pseudo-random number
in the range 0 to less than 1 (inclusive of 0, but not 1) with approximately
uniform distribution over that range — which you can then scale to your desired
range. The implementation selects the initial seed to the random number
generation algorithm; it cannot be chosen or reset by the user.*/

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

console.log(getRandomInt(3));// expected output: 0, 1 or 2
console.log(getRandomInt(1));// expected output: 0
window.crytpo.getRandomValues();//it is used for web crytpo api 
console.log(Math.random());// expected output: a number from 0 to <1 0.4722053468990761

//date object

let date = new Date();
console.log (date);


// the hour in your current time zone

let getHour = new Date();
console.log(getHour.getHours());
console.log(getHour.getMinutes());
console.log(getHour.getSeconds());


//number operator

let num1 = 123;
console.log(num1);

let num2 =12e5;
console.log(num2);

//string is a set characters
// by string literal
let str="my name is ananth";
console.log(str);

// by string object ( using new keyword)


let stringName =new String("hello world");
console.log (stringName);

//character at a given index
let stringName =("hello world");
console.log (stringName.charAt(7));


//concat string or join two strings

let str1= "hello ";
let str2="world";
let str3= str1.concat(str2);
console.log(str3);

//indexOf in string method
let str5="Today is Ugadi";
let str6=str5.lastIndexOf("is");
console.log(str6);

//lastIndexOf in string method
let str5="javascipt is to learn in javatpoint";
let str6=str5.lastIndexOf("java");
console.log(str6);

//uppercase
let something="my name is sharath";
let something1= something.toUpperCase();
console.log(something1);

slice and trim

//slice in string
let str11="something"
let str12=str11.slice(2,4);
console.log(str12);

//trim in string
let str15="             hello world                   "
let str16=str15.trim();
console.log(str16);

//split in string

let str15="we are learning javascipt "
console.log(str15.split(""));