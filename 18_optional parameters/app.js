//optional parameters
/*By definition, an Optional Parameter is a handy 
feature that enables programmers to pass less number 
of parameters to a function and assign a default value.*/

/*
function exampleFunction(parameter1, parameter2) {
  // code
}
*/

function add(a, b = 1) {
	return a + b;
  }
  
  console.log(add(1, 2));
  // expected output: 3
  
  console.log(add(1));
  // expected output: 2
  
  
  
  //optional parameters
  let greet = function(name, age){
	  let msg = `Hello ${name} you are ${age} yrs old`;
	  console.log(msg);
  };
  greet('john', 40);