/*A promise is an object that may produce a single value some time in the future: 
either a resolved value, or a reason that it’s not resolved (e.g., a network error occurred).
A promise may be in one of 3 possible states: fulfilled, rejected, or pending. 
Promise users can attach callbacks to handle the fulfilled value or the reason for rejection.*/
 
 
 /*
How Promises Work
A promise is an object which can be returned synchronously from an asynchronous function. 
It will be in one of 3 possible states:

1) Fulfilled: onFulfilled() will be called (e.g., resolve() was called)
2) Rejected: onRejected() will be called (e.g., reject() was called)
3) Pending: not yet fulfilled or rejected
*/

Important Promise Rules

A standard for promises was defined by the Promises/A+ specification community. 
There are many implementations which conform to the standard, including the JavaScript standard ECMAScript promises.

Promises following the spec must follow a specific set of rules:

1)A promise or “thenable” is an object that supplies a standard-compliant .then() method.
2)A pending promise may transition into a fulfilled or rejected state.
3)A fulfilled or rejected promise is settled, and must not transition into any other state.
4)Once a promise is settled, it must have a value (which may be undefined). That value must not change.

Change in this context refers to identity (===) comparison. An object may be used as the fulfilled value, and object properties may mutate.
Every promise must supply a .then() method with the following signature:

//Example using Promise
<!DOCTYPE html>
<html>
<body>

<h2>JavaScript Promise</h2>

<p id="demo"></p>

<script>
function myDisplayer(some) {
  document.getElementById("demo").innerHTML = some;
}

let myPromise = new Promise(function(myResolve, myReject) {
  let req = new XMLHttpRequest();
  req.open('GET', "mycar.html");/
    if (req.status == 200) {
      myResolve(req.response);
    } else {
      myReject("File not Found");
    }
  };
  req.send();
});

myPromise.then(
  function(value) {myDisplayer(value);},
  function(error) {myDisplayer(error);}
);
</script>

</body>
</html>

//Example using Callback
<!DOCTYPE html>
<html>
<body>

<h2>JavaScript Promise</h2>

<p id="demo"></p>

<script>
function myDisplayer(some) {
  document.getElementById("demo").innerHTML = some;
}

let myPromise = new Promise(function(myResolve, myReject) {
  let req = new XMLHttpRequest();
  req.open('GET', "mycar.html");
  req.onload = function() {
    if (req.status == 200) {
      myResolve(req.response);
    } else {
      myReject("File not Found");
    }
  };
  req.send();
});

myPromise.then(
  function(value) {myDisplayer(value);},
  function(error) {myDisplayer(error);}
);
</script>

</body>
</html>


reference url:https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise