// console.log("DataTypes in JS");
 x = "kalyani";   //bad practice (no keyword)
var y = 5;      // old way
let z = 4;      // modern & recommended
const c = 9;    // constant (cannot be changed)

// there are 4ways to declare the variable  but best way is use the declator
console.log(x);
console.log(y);
console.log(z);
console.log(c);

let firstname="kalyani";
let lastname="desale";
console.log(firstname,lastname);

//String concatenation
fullname=firstname+" "+lastname;
console.log(fullname); // kalyani desale

//String methods
console.log(fullname[0])//// first character
console.log(fullname.toLowerCase())
console.log(fullname.toUpperCase())


//trim(), lastIndexOf(), includes()
let kd="      kalyani is good girl     ";
let hd=kd.trim();
console.log(kd);
console.log(hd);   //trim() removes extra spaces
console.log(hd.lastIndexOf("girl")) //16
console.log(hd.lastIndexOf("girls")) //-1 not found

console.log(hd.includes("girl")) //true //find karta hai

//slice()
let practice="programmer";
console.log(practice);
console.log(practice.slice(1,6))// slice(start, end) → end index not included

//split()
 let favcolor="red blue black pink";
 let color=favcolor.split(" ");
 console.log(color);  //  ["red", "blue", "black", "pink"]


//String joining
 let arr="hello";
 let join=arr+" "+"kalyani";
 console.log(join);  // hello kalyani


//== and ===
 let n1=22;
 console.log(n1=="22"); //true  //check value only
 console.log(n1==="22");//false //check value + type
//Always prefer ===

//Type conversion
 
let n2= 24;
let n3=String(n2);
console.log(typeof(n3));

//Error and hoisting and temporal dead zone
console.log(a); 
let a=10; //Because let variables cannot be used before declaration


let newdishes = ["Kajukatli", "Rasgulla"];
console.log(dishes.concat(newdishes));

