//what is an object
//object is a real world entity/thing

//class oriented / functional oriented programming

//for example we have camera brand 

//let cameraBrand ='canon';
//let  cameraPrice = 35000 ;
//let cameraColor = 'black';

//instead of creating all these variables you can create an object
//js object
//20 18 16 
//{ brand:'canon', price:35000, color:black, mfg:22021}
let prop ='color';
let  camera = {
	brand : 'canon',
	price : 35000,
	color : 'black' ,
	mfg : 2021 ,
	
};
console.log(camera[prop]);

//access  the properties of an object
console.log (camera.brand);

//access the non-existing property
console.log (camera.megaPixel);//undefined

//access the properties using dot ,[] notation
console.log (camera.price);//35000
console.log (camera['price']);//35000


//for dynamic properties dot , [] notation
//let prop ='color';
//console.log(camera.prop);//undefined
//console.log(camera[prop]);

//nested object( an object inside an object)
let student ={
	name : 'Kavya',
	age : 28,
	address : {
		street : 'DVG Road',
		city : 'Bangalore',
		state : 'Karnataka'
	}
	
}
console.log(student);

//access the nested object
console.log (student.address);

//access the properties of object
console.log (student.address.street);

//CURD operation with object
//what is CURD : Create and read operation
//create operation
let mobile ={};
mobile.brand = 'Apple';
mobile.color ='silver';
mobile.price ='45000';
mobile.isInsured = 'false';
delete mobile.isInsured;
console.log (mobile);

//Read operation
console.log (mobile.brand); //apple

//update operation
console.log(mobile.price);//45000
mobile.price = 35000;
console.log(mobile);

//delete operation
delete mobile.isInsured;
console.log (mobile);
