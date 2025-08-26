//function with object as parameter
function accident() {
    for( var i = 0; i < arguments.length; i++ ) {
        console.log("This accident was caused by " + arguments[i]);
    }
}
accident("me","a car","alcohol","a tree that had no right to be in the path of my driving");

// 1st output :This accident was caused by me
//2nd output  :This accident was caused by a car

//function with array as parameter

let x = [ 'p0', 'p1', 'p2' ]; 
call_me(x);

function call_me(params) {
  for (i=0; i<params.length; i++) {
    console.log(params[i])
  }
}

//function inside an object 

let user = {
  name: "John",
  age: 30,

  sayHi() {
    // "this" is the "current object"
    console.log(this);
  }

};

user.sayHi(); // John


//nested function -closure

function init() {
  let name = 'Rahul'; // name is a local variable created by init
  function displayName() { // displayName() is the inner function, a closure
    console.log(name); // use variable declared in the parent function
  }
  displayName();
}
init();
