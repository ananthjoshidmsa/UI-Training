// storage

//local -string- JSON.stringify(), parse()

// -> setItem ('key', 'value');//create /update
//getItem('key');//read operation
//removeItem ('key'); //delete
//clear();// to delete all the data


/*LocalStorage is a datastore available in browsers. Data is stored as key/value pairs of strings, and each domain has access to its LocalStorage.

When storing JavaScript objects, be sure to correctly convert them to a string with JSON.stringify() before saving. As you retrieve the data, convert them to an object with JSON.parse().

When using LocalStorage, avoid processing large amounts of data as it could degrade performance because its functions are synchronous. Most importantly, be sure that no sensitive user or application data is stored in LocalStorage.*/

//and session storage
// -> setItem ('key', 'value');//create /update
//getItem('key');//read operation
//removeItem ('key'); //delete
//clear();// to delete all the data

//pratiical example in local storage



//set
localStorage.setItem("tech", "JavaScript");

//get
 let techStack = localStorage.getItem("tech");
 console.log(techStack);


//delete

localStorage.removeItem("tech");
console.log(localStorage.getItem("tech"));
