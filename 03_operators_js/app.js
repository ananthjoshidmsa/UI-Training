/*
Assignment operator : =
arithmetic operator : + - / * %
short hand Math operator : += , -=, /=, *=
conditional operator : <,>,<=,=,!==
unary operator : ++,--
logical operator : && , ||, ^

Ternary operator : ?:
Equality operator : ==, ===
*/

//Assignment operator : =

let test= 10;
console.log(test);

//arithmetic operator : + - / * %

let num1=10;
let num2=20;
console.log(`sum ${num1 + num2}`);
console.log(`sum ${num1 - num2}`);
console.log(`sum ${num1 * num2}`);
console.log(`sum ${num1 / num2}`);

// find the number is even or odd

let number=2020;
if(number % 4 === 0){
console.log(` ${number} is an even number`);
}

else{
console.log(` ${number} is an odd number`);
}



//short hand Math operator : += , -=, /=, *=
let a=20;
let b=30;
let add=10;
add=add+(a+b);
add +=(a+b);
console.log(add);


//conditional operator : <,>,>=,<=,=,!==
let marks=35;
if(marks <= 35){
console.log(` you have failed  the exam`);
}
else{
console.log(` you have passed  the exam`);
}

//unary operator : ++,--
let x=10;
x = x+1;
x += x+1;
x ++;
console.log(x);


//logical operator : && , ||, ^
/*
 And=> T && T ->T
 OR=> F || F -> F
 XOR=> T ^ F , F ^ T -> T
*/

let inRealation = true;
let parentAgree = false;
if(inRealation && parentAgree ){
console.log(` get married soon`);
}
else{
console.log(` wait for parents agreed`);
}

//Ternary operator : ?:

/*
syntax :(condition)?
what is the condition here is any of the operator like conditional 
*/

let marks=25;
let message = ``;
(marks <= 35) ? message =` you failed the exam` :message = `you cleared the Exam`
console.log( message);

//Equality operator : ==, ===
let x = 10;
let y = 20;// it will convert string into number in == operator
if(x == y){
console.log(`both are equal`);
}
else{
console.log(`both are not equal`);
}

//== will do comparision and do conversion
// === will do only comparision