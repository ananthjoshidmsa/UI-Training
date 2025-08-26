//defination of function
//its a block of statements which taken in a set of parameters and does some process and returns the result.
//why we use the function
//for re-usability


//print 0-10 diff 1
let result = ``;
for (let i=0;  i <= 10; i++){
	result += `${i} `;
}
console.log (result);


function printNumber (){

	let result = ``;
for (let i=0;  i <= 10; i++){
	result += `${i} `;
}
console.log (result);

}
printNumber(); //function call / execution



//simple function
//function without parameters

function  greet(){
	console.log('Good Morning');
}
greet();

//function expression
//what is function expression is you can assign the function defination itself as a value to a variable is called expression.

let  greetMe=function (){
	console.log('Good Morning');
}
greetMe();

//function with parameter 
function wishMe  (name,age){
	let message =	`Hello ${name} you are ${age} yrs old`;
	console.log(message);
};
wishMe('Nisha',25);


//function with return type

function sum(p1, p2) {
  return p1 * p2;
}
sum(4, 3);




