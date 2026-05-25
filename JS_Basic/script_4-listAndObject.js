console.log("List and Objects")

let car={
    color:"black",
    model:"2022",
    company:"tata"

}
console.log(car)
console.log(car.color,car.company,car.model)

let obj={
    prop1:"value1",
    prop2:"value2",
    prop3:"value3"
}
delete obj.prop1;
console.log(obj)

delete obj["prop1"];
console.log(obj)


let person={
    firstName:"kalyani",
    lastName:"desale",
    bornyear:"2000",
    getfunction:function(){
        return `my name is ${this.firstName} ${this.lastName} and my bornyear is ${this.bornyear}`
    }
}
console.log(person.getfunction())


