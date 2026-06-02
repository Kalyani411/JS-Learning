## Creating an Object

Object is store data in key value pair

### syntax

let car = {
    color: "black",
    model: "2022",
    company: "tata"
}

## Accessing the object properties
using dot

### syntax

console.log(car.color)

## Delete Object property

### syntax

delete car.color

## Object with method

object contains properties and methods 

### syntax

let car={
    color:"red",
    model:"2022",
    company:"tata",
    getfunction:function(){
        return `this is a ${this.color} ${this.company} car of the model ${this.model}`
    }

}
// this is a keyword that refers to the object that is currently executing the function. In an object method, this refers to that object and is used to access its properties and methods.