/*Spread operator allows an iterable to expand in places where 0+ arguments are expected.
It is mostly used in the variable array where there is more than 1 values are expected.
It allows us the privilege to obtain a list of parameters from an array.
 Syntax of Spread operator is same as Rest parameter but it works completely opposite of it.
 var variablename1 = [...value]; 
 */
 
 // normal array concat() method
 let arr = [1,2,3];
 let arr2 = [4,5];
   
 arr = arr.concat(arr2);
   
 console.log(arr); // [ 1, 2, 3, 4, 5 ]
 
 
 // spread operator doing the concat job
 let arr = [1,2,3];
 let arr2 = [4,5];
   
 arr = [...arr,...arr2];
 console.log(arr); // [ 1, 2, 3, 4, 5 ]
 
 Copy(like splice method)
 
 In order to copy the content of array to another we can do something like this:
 
 // copying without the spread operator
 let arr = ['a','b','c'];
 let arr2 = arr;
   
 console.log(arr2); // [ 'a', 'b', 'c' ]
 
 
 // changed the original array
 let arr = ['a','b','c'];
 let arr2 = arr;
   
 arr2.push('d');
   
 console.log(arr2);
 console.log(arr); // even affected the original array(arr) 
 
 // spread operator for copying 
 let arr = ['a','b','c'];
 let arr2 = [...arr];
   
 console.log(arr); // [ 'a', 'b', 'c' ]
   
 arr2.push('d'); //inserting an element at the end of arr2
   
 console.log(arr2); // [ 'a', 'b', 'c', 'd' ]
 console.log(arr); // [ 'a', 'b', 'c' ]
 
 
 Expand
 
 Whenever we want to expand an array into another we do something like this:
 
 // normally used expand method
 let arr = ['a','b'];
 let arr2 = [arr,'c','d'];
   
 console.log(arr2); // [ [ 'a', 'b' ], 'c', 'd' ]
 
 
 // expand using spread operator
   
 let arr = ['a','b'];
 let arr2 = [...arr,'c','d'];
   
 console.log(arr2); // [ 'a', 'b', 'c', 'd' ]
 
 
 Math
 
 The Math object in javascript has different properties that we can 
 make use of to do what we want like finding the minimum from a list
 of numbers, finding maximum etc. Consider the case that we want to 
 find the minimum from a list of numbers,we will write something like this:
 
 console.log(Math.min(1,2,3,-1)); //-1 
 
 
 // min in an array using Math.min()
 let arr = [1,2,3,-1];
 console.log(Math.min(arr)); //NaN
 
 // with spread 
 let arr = [1,2,3,-1];
   
 console.log(Math.min(...arr)); //-1
 
 
 
 Example of spread operator with objects
 
 ES6 has added spread property to object literals in javascript.
 The spread operator (…) with objects is used to create copies of
 existing objects with new or updated values or to make a copy of
 an object with more properties. Let’s take at an example 
 of how to use the spread operator on an object,
 
 
 
 const user1 = {
     name: 'Jen',
     age: 22
 };
   
 const clonedUser = { ...user1 };
 console.log(clonedUser);
 
 
 example 2:
 /*mergedUsers is a copy of user1 and user2. Actually, 
 every enumerable property on the objects will 
 be copied to mergedUsers object. 
 The spread operator is just a shorthand for the 
 Object.assign() method but, they are some differences between the two.*/
 
 const user1 = {
     name: 'Jen',
     age: 22,
     city: 'bangalore',
 };
   
 const user2 = {
     name: "Andrew",
     location: "Philadelphia" 
 };
   
 const mergedUsers = {...user1, ...user2};
 console.log(mergedUsers);