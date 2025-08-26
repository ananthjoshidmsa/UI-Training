/*
1.shift() -> remove the first element form the array
2.unshift() -> add the first element to the array
3.push () -> add the last element to the array
4.pop () -> remove the last element to the array
5.sort () -> to sort the array in ascending order
6.reverse () -> to reverse the array elements
7.splice () -> o remove/ replace in the middle
8.split () -> to split a string to an array
9.join () ->to join the array element to the string
10.slice () ->to create a new copy of the array
11.forEach () -> to loop the array element
12.find () -> find exact element with condition from
13.filer () -> to filer the array element
*/

//functions of an array
//shift() -> remove the first element form the array
let fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.shift();
console.log(fruits);

//unshift() -> add the first element to the array
let fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.shift();
fruits.unshift("Lemon","Pineapple");
console.log(fruits)

//push () -> add the last element to the array
let fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.shift();
fruits.unshift("Lemon","Pineapple");
console.log(fruits);
fruits.push("Kiwi");
console.log(fruits);


//pop () -> remove the last element to the array
let fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.shift();
fruits.unshift("Lemon","Pineapple");
console.log(fruits)
fruits.push("Kiwi");
fruits.pop();
console.log(fruits);


//sort () -> to sort the array in ascending order
let fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.shift();
fruits.unshift("Lemon","Pineapple");
console.log(fruits)
fruits.push("Kiwi");
fruits.pop();
fruits.sort();

//reverse () -> to reverse the array elements
let fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.shift();
fruits.unshift("Lemon","Pineapple");
// console.log(fruits)
// fruits.push("Kiwi");
// fruits.pop();
// fruits.sort();
fruits.reverse();

/*let abc= ['IPL Match btwn kxip'];
let xyz =['MI won the match'];
let abcd= abc.join(xyz);
console.log(abcd);*/

//splice () ->  remove/ replace in the middle
let fruits = ["Banana", "Orange", "kiwi","Apple", "Mango"];
fruits.splice([3]);
console.log(fruits);

//split () -> to split a string to an array
let str = 'The quick brown fox jumps over the lazy dog.';
let words = str.split(' ');
console.log(words[5]);
// expected output: "fox"

let chars = str.split('');
console.log(chars[8]);
// expected output: "k"

let strCopy = str.split();
console.log(strCopy);

// expected output: Array ["The quick brown fox jumps over the lazy dog."]

//join () ->to join the array element to the string
let fruits = ["Banana", "Orange", "kiwi","Apple", "Mango"];
fruits.join(" and  ");

//slice () ->to create a new copy of the array
let fruits = ["Banana", "Orange", "kiwi","Apple", "Mango"];
fruits.slice(0,4);

//forEach () -> to loop the array element
let fruits = ["Banana", "Orange", "kiwi","Apple", "Mango"];
fruits.forEach(element => console.log(element));


//find () -> find exact element with condition from
let numbers = [5,12,28,45,62];
let found = numbers.find(element => element > 10);
console.log(found);

//filer () -> to filer the array element
let fruits = ["Banana", "Orange", "kiwi","Apple", "Mango"];
let output= fruits.filter(fruit => fruit.length > 5);
console.log(output);


/*let fruits = [10, 20, 400,600, 200];
let output= fruits.filter(fruit => fruit > 100);
console.log(output);
*/



