/*Es6 / ES-2015 Features

1) Template Strings (`)back tick operator
2) optional parameter
3) Arrow Function
4) for-of loop
5) destructuring concept
6) spread operator

*/

//ES11 is latest version the base for all these is ES6 

//1) Template Strings (`)back tick operator
/*what is actual template string is back tick operator 
this is actual introduce to replace the string conconcetation of the operator in the eariler version of js
so why it has to be replaced & the benefit of replacing it for example if we take*/


let mobile ={
	brand :'Apple',
	color : 'silver',
	price : '45000'
}

let msg = "BRAND : " + mobile.brand + " COLOR : " +mobile.color + " PRICE : " +mobile.price;
console.log(msg);

let msg1 = `BRAND : ${mobile.brand} COLOR : ${mobile.color} PRICE : ${mobile.price}`;
console.log(msg1);


//Task : if we want to show this in ul li the mobile brand,color,price how we achive it in es5 and es6

//template 1:

// "<ul>"+
// 		"<li>" + mobile.brand +"</li>"+
// 		"<li>" + mobile.color +"</li>"+
// 		"<li>" + mobile.price +"</li>"+
// "</ul>";

// //template2:
// `<ul>
// <li> ${mobile.brand}</li>
// <li> ${mobile.color}</li>
// <li> ${mobile.price}</li>
// </ul>`


//1) to anyalise what has to be done 
// 2) what statements to write 
//3) what logic has to to be written
// 4) how to append the logic on the screen
// 5) to get the result / error to debug


window.onload = function() {

	let mobile = [
	
		{
			Brand: 'Apple',
			color: 'black',
			price: '45000'
		}
	];
	
	let mobileProp = '';
	
	for (mob of mobile) {
	
		mobileProp += '<li>' + `Brand: ${mob.Brand}` + '</li>' +
			'<li>' + `Color: ${mob.color}` + '</li>' + 
			'<li>' + `Price: ${mob.price}` + '</li>';
	}
	
	document.getElementById("mobile").innerHTML = mobileProp;
}