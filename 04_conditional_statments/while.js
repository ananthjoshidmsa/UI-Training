//while loop syntax
initialization
while(condition){
//statment
//incre/decre(always last line)
}

// same example as for loop 
//print the value 0-10
let result =``;
let i=20;
while(i <= 10){
	result += `${i} ,`;
	i++;
}
console.log(result);

//if we dont want comma in last 
let result =``;
let i=0;
while(i <= 10){
	if (i <= 9){
		result += `${i} ,`;
	}
	else{
		result +=`${i}`;
	}
	i++;
}
console.log(result);

//do-while
initialization;
do{
//statment
//incre/decre(always last line)
}
while(condition)';

//print from 20-0 diff 2

result=``;
i =20;
do {
	if(i > 0){
		result += `${i} ,`;
	}
	else{
	result += `${i} `;
	}
	i -= 2;
}
while (i >= 0);
console.log(result);