// function syntax
function sum(){
    //your logic
}

sum() //calling the function

// Function with parameter
function sum1(name){
    console.log("Hello my name is ",name)

}
sum1("kd")

// Function with send return value

function sum2(a,b){
 return a+b;
}
let result=sum2(2,3)
console.log(result)

add(2, 3); 

function add(a, b) {
  return a + b;
}

let result1=add(2,9)
console.log(result1)

//Function declaration
console.log(add1(2,3))
function add1(a,b){
    return a+b;

}

//Function Expression
console.log(add3(2,3))

const add3=function(a,b){
    return a+b;
}
//error- Cannot access 'add3' before initialization

//setTimeout
 setTimeout(sum1,5000)
//runs once after 5sec


//setInterval 
setInterval(sum1,3000) //runs every 5sec
clearInterval() //stop inteval using id
