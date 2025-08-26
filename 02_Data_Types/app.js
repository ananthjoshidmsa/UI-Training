/*
In this session we will discuss data type

The type of data which we can assign to a variable

These are the basic or premitive data types
1) Number > any type of number
2) string > any text data
3) Boolean > two values ie., true / false
4)undefined
5) null

*/

//string

let employeeName= 'John'; 
console.log( employeeName);//to get the name
console.log( typeof employeeName);//to get the datatype
console.log(`value :${employeeName} type :${ typeof employeeName} `);

//number
let employeeAge = 40;
console.log(`value :${employeeAge} type :${ typeof employeeAge}`);

//Boolean
let isManager = true ; 
console.log(`value :${isManager} type :${ typeof isManager}`);

//undefined

let name;//variable declaration
console.log(`value :${name} type :${ typeof name} `);
name='Ananth';//assignment of a variable
console.log(name);


//null
let test=null;
console.log(`value :${test} type :${ typeof test} `);


//Reassignment is allowed
let abc;
abc=10;
abc='test';
console.log(`value :${abc} type :${ typeof abc}`);

