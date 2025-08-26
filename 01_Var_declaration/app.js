//how to declare a variable in js
//variable declarations--->
 //what is 10+20=?
 /* if you are new to programming let is a key word to declare a vaiable
 what this a/b vaiable name/reference name/reference
 = is assignmen operator
 10 value/data
; end of the statement

let a=10;
let b=20;
let sum=(a+b)
console.log (sum);
console.log ('The sum of a, b is :' + sum);// its es5 syntax

*/ 

 //from es6 concept we have concept called template stirng or template literal('')back tick 
 let num1=20 ;
 let num2=30 ;
 let sum=(num1+num2);
console.log(`sum of  ${num1}, ${num2} is ${sum}`);//es6 vaiable declarations

 //var is old version, its before es6 concept we shall discuss what is the difference b/w let and var latet
 
//There are some rules in declarating vaiable :



/*this is not the way to declarating variable

let a=10;
let b=20;
let c=30;
let d=40;
the rules for declarating variable

1) all variable are case sensitive

Ex: let name= "ananth"
console.log(Name);//error

2) All variable should be camel case

what is camel case
supose i want to write
let age=40;
let myEmployeeName=john;

3) Max allowed char is 15 

4) char allowed for declarating var a-z,A-z/$,_/numbers(0-9)

for ex: 
let number=10;//valid
let $number=20;//valid
let _number=30;//valid
let number_1=40;//valid
let 1number=20;// not valid: rule is var should not start with number
let #name=John;//not valid


5) A variable must not be redeclared
Ex: let name=Ananth;
let name=John;
console.log(name);
This is an error
*/
