//Array concept in js
//what is an array
//what is an object - any real world thing is called object
// Array is a collection of multiple object
// defination: Array is an indexed collection  of elements (object/ string / array / boolean /number)
//array values start from 0
// lets start with array concept

//creation of an array
//if we want to store the values 
let a=10;
let b=20;
let c=30;
//if i want to store collection of 10 values then we use the concept called array
//for example collection of hobbies, collection of mobiles, 
let numbers =[10,20,30];
console.log(numbers);

//access the elements of the array
console.log(numbers[0]);

//access the non-existing
console.log(numbers[3]);

//Iteration of array elements
let colors =['white', 'black', 'silver', 'yellow', 'purple', 'blue'];
console.log(colors);

//1. normal for-loop es5 version
let result ='';
for (let i=0; i <= colors.length-1; i++){
	result += `${colors[i]} ,`;
}
console.log(result);

//2. for in loop upto es5 version
let colors =['white', 'black', 'silver', 'yellow', 'purple', 'blue'];
let result ='';
for (let a in colors){
	console.log(a);
}

//3. for of loop from ES6
let colors =['white', 'black', 'silver', 'yellow', 'purple', 'blue'];
let result = ``;
for (let color of colors){
	result += ` ${color}` ;
}
console.log (result);

// 4. forEach function using arrow function from es6

let colors = ['white', 'black', 'silver', 'yellow', 'purple', 'blue'];
colors.forEach(element => console.log(element));

// Array of objects

let employees = [
	{
		id : 1,
		name : 'John',
		age : 40,
		designation : 'Manager',
		isActive : true
	},
	
	{
		id : 2,
		name : 'Sharath',
		age : 30,
		designation : 'Assocaiate',
		isActive : false
	}
];

//access of all employees

console.log (employees);

console.log (employees[0]);

//iterate employees
result =``;
for (let employee of employees){
	result += `${employee.name} `;
}
console.log (result);


//filter the junior employees : age <= 30
console.log (employees);
let juniorEmployees =[];
for ( employee of employees){
		if (employee.age <=30){
		juniorEmployees.push(employee);
		}
}
console.log(juniorEmployees);

//filter active employee : isActive:true
let activeEmployees = [];
for (let employee of employees){
		if (employee.isActive ){
			activeEmployees.push(employee);
		}
}
console.log(activeEmployees);