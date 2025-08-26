/* The for...of statement creates a loop iterating over iterable objects, including: built-in String, 
Array, array-like objects (e.g., arguments or NodeList), TypedArray, Map, Set, and user-defined iterables.
It invokes a custom iteration hook with statements to be executed for the value of each distinct property of the object.*/


const array1 = ['a', 'b', 'c'];

for (const element of array1) {
  console.log(element);
}

// expected output: "a"
// expected output: "b"
// expected output: "c"

//normal function
(function() {
  for (const argument of arguments) {
    console.log(argument);
  }
})(1, 2, 3);

// 1
// 2
// 3

//reference url:https://hacks.mozilla.org/2015/04/es6-in-depth-iterators-and-the-for-of-loop/