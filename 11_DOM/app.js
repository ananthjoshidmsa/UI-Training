 
function printvalue(){  
var name=document.form1.name.value;  
console.log("Welcome: "+name);  
}  

function getcube(){  
  var number=document.getElementById("number").value;  
  console.log(number*number*number);  
  }  

  function totalelements()  
{  
var allgenders=document.getElementsByName("gender");  
console.log("Total Genders:"+allgenders.length);  
}  

function countpara(){  
  var totalpara=document.getElementsByTagName("p");  
  console.log("total p tags are: "+totalpara.length);  
}

function counth2(){  
  var totalh2=document.getElementsByTagName("h2");  
  console.log("total h2 tags are: "+totalh2.length);  
  }  
  function counth3(){  
  var totalh3=document.getElementsByTagName("h3");  
  console.log("total h3 tags are: "+totalh3.length);  
  }  