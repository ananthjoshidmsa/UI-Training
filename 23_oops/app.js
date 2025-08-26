//Introduction to Object Oriented Programming in JavaScript

The Object Oriented mechanism supported by JavaScript to get most out of it. 
Some of the common interview question in JavaScript on OOPS includes,
- “How Object-Oriented Programming is implemented in JavaScript? 
How they differ from other languages? Can you implement Inheritance in JavaScript and so on…”
There are certain features or mechanisms which makes a Language Object-Oriented like: 

1)Object
2)Classes
3)Encapsulation
4)Inheritance

/*1)Object– An Object is a unique entity which contains property and methods. 
For example “car” is a real life Object, which have some characteristics like color,
type, model, horsepower and performs certain action like drive. The characteristics
of an Object are called as Property, in Object Oriented Programming and the actions 
are called methods. An Object is an instance of a class. Objects are everywhere in 
JavaScript almost every element is an Object whether it is a function,arrays and string. 
Note: A Method in javascript is a property of an object whose value is a function. 
Object can be created in two ways in JavaScript: 
Using an Object Literal */



//Defining object
let person = {
    first_name:'Mukul',
    last_name: 'Latiyan',
  
    //method
    getFunction : function(){
        return (`The name of the person is 
          ${person.first_name} ${person.last_name}`)
    },
    //object within object
    phone_number : {
        mobile:'12345',
        landline:'6789'
    }
}
console.log(person.getFunction()); 
console.log(person.phone_number.landline);


//Using an Object Constructor: 
A Constructor is a function that creates an instance of a class which is typically called an Object. 
in js a Constructor get called when you declare an object using the new keyword.
Purpose : create an object and set values if there are any object properties Present.

Constructor(){......}

// use : where you able to create custom initalization of object ? Yes in Constructor and no in object
// but you cant create an validationError clas does not need an explicit Constructor

// validationError:
//validator error using json using let 
class Error {
    constructor(message){
        this.message = message ;
        this.name = "Error"; 
    }
}

class validationError extends Error{
    constructor (message){
        super(message);
        this.name = "validationError";
    }
}
function test(){
    throw new validationError("this is an error...");
}
test();

class person {

    constructor(name){
        this.name= name ;
    }
    intro(){
        console.log(`Hello, my name is ${this.name}`);
    }
}
const otto = new person('kavya');
otto.introduce ();

//using a constructor
function person(first_name,last_name){
   this.first_name = first_name;
   this.last_name = last_name;
}
//creating new instances of person object
let person1 = new person('Mukul','Latiyan');
let person2 = new person('Rahul','Avasthi');
  
console.log(person1.first_name);
console.log(`${person2.first_name} ${person2.last_name}`);

/*Using Object.create() method: The Object.create() method creates a new object, 
using an existing object as the prototype of the newly created object. */


// Object.create() example a
// simple object with some properties
const coder = {
    isStudying : false,
    printIntroduction : function(){
        console.log(`My name is ${this.name}. Am I 
          studying?: ${this.isStudying}.`)
    }
}
// Object.create() method
const me = Object.create(coder);
  
// "name" is a property set on "me", but not on "coder"
me.name = 'Mukul'; 
  
// Inherited properties can be overwritten
me.isStudying = true; 
  
me.printIntroduction(); 


/*2)Classes– Classes are blueprint of an Object. A class can have many Object,
 because class is a template while Object are instances of the class or the concrete implementation. 
 Before we move further into implementation, we should know unlike other Object Oriented Language 
 there is no classes in JavaScript we have only Object. To be more precise, JavaScript is a prototype
 based object oriented language, which means it doesn’t have classes rather it define behaviors using 
 constructor function and then reuse it using the prototype. 
 Note: Even the classes provided by ECMA2015 are objects.
 */
 
//Example: 
//Lets use ES6 classes then we will look into traditional way of defining Object and simulate them as classes.
//this is using ES5
function functionName()
 {
    //properties to be defined

    VehicleName = Name ='Access',
    VehicleMaker = maker ='suzuki',
    VehicleEngine = engine='125cc';
}
functionName();
console.log(Name);


//this is using ES6
// Defining class using es6
class Vehicle {
  constructor(name, maker, engine) {
    this.name = name;
    this.maker =  maker;
    this.engine = engine;
  }
  getDetails(){
      return (`The name of the bike is ${this.name}.`)
  }
}

// Making object with the help of the constructor
let bike1 = new Vehicle('Hayabusa', 'Suzuki', '1340cc');
let bike2 = new Vehicle('Ninja', 'Kawasaki', '998cc');
  
console.log(bike1.name);    // Hayabusa
console.log(bike2.maker);   // Kawasaki
console.log(bike1.getDetails());

//Traditional Way.

// Defining class in a Traditional Way.
function Vehicle(name,maker,engine){
    this.name = name,
    this.maker = maker,
    this.engine = engine
};
  
Vehicle.prototype.getDetails = function(){
    console.log('The name of the bike is '+ this.name);
}
  
let bike1 = new Vehicle('Hayabusa','Suzuki','1340cc');
let bike2 = new Vehicle('Ninja','Kawasaki','998cc');
  
console.log(bike1.name);
console.log(bike2.maker);
console.log(bike1.getDetails());

/*As seen in the above example it is much simpler to define and reuse object in ES6. 
Hence, we would be using ES6 in all our examples.*/

/*3)Encapsulation – The process of wrapping property and function within a single unit is known as encapsulation. 
Let’s understand encapsulation with an example.*/


//encapsulation example
class person{
    constructor(name,id){
        this.name = name;
        this.id = id;
    }
    add_Address(add){
        this.add = add;
    }
    // telephoneNumber(addOne){
    //     this.add =addOne ;
    // }
    getDetails(){
        console.log(`Name is ${this.name},Address is: ${this.add}`);
    }
}
  
let person1 = new person('Mukul',21);
person1.add_Address('Delhi');
// person1.telephoneNumber(111111);
person1.getDetails();


/*In the above example we simply create an person Object using the constructor and Initialize 
it property and use it functions we are not bother about the implementation details.
We are working with an Objects interface without considering the implementation details.

Sometimes encapsulation refers to hiding of data or data Abstraction which means representing 
essential features hiding the background detail. Most of the OOP languages provide access 
modifiers to restrict the scope of a variable, but their are no such access modifiers in 
JavaScript but their are certain way by which we can restrict the scope of variable within the Class/Object.  */


//Example: 

// Abstraction example
function person(fname,lname){
    let firstname = fname;
    let lastname = lname;
  
    let getDetails_noaccess = function(){
        return (`First name is: ${firstname} Last 
            name is: ${lastname}`);
    }
  
    this.getDetails_access = function(){
        return (`First name is: ${firstname}, Last 
            name is: ${lastname}`);
    }
}
let person1 = new person('Mukul','Latiyan');
console.log(person1.firstname);
console.log(person1.getDetails_noaccess);
console.log(person1.getDetails_access());


/*4)Inheritance – It is a concept in which some property and methods of
an Object is being used by another Object. Unlike most of the OOP languages
where classes inherit classes, JavaScript Object inherits Object i.e. certain features
(property and methods)of one object can be reused by other Objects. 
Lets’s understand inheritance with example:  */



//Inhertiance example
class person{
    constructor(name){
        this.name = name;
    }
    //method to return the string
    toString(){
        return (`Name of person: ${this.name}`);
    }
}
class student extends person{
    constructor(name,id){
        //super keyword to for calling above class constructor
        super(name);
        this.id = id;
    }
    toString(){
        return (`${super.toString()},Student ID: ${this.id}`);
    }
}
let student1 = new student('Mukul',22);
console.log(student1.toString());