## Function

Function is reusable block of code,designed to perfornm a specific task

### syntax

function add(){

}

## function with parameter

function with parameter is a function that accept the value as a input

### syntax

function add(name){
    console.log("my name is"name,)

}

add(kalyani) //my name is kalyani

//parameter:-name
//argument:-kalyani

## function with return value 

A function calculate something and return the result back to caller using return keyword

### syntax

function add(a,b){
    return a+b;

}

add(2,3)

## function Declaration and function Expression

A Function Declaration is hoisted and can be called before its definition, while a Function Expression is assigned to a variable and cannot be used before initialization.

### Function Declaration-syntax

console.log(2,3)
function add(a,b){
    return a+b

}//hoisted

### Function Expression-syntax

console.log(2,3)
const add=function(a,b){
    return a+b

}//not hoisted


## SetTimeout

run a function once after a specified delay

### syntax

setTimeout(add,5000)//excute only one time after 5 sec

## setInterval

run a function repeatetely after specific interval 

### syntax

setInterval(add,5000)//execute every 5 sec

## clearInterval

stop the setInterval

### syntax

const id=setInterval(add,3000)
clearInterval(id)

