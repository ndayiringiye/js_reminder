// console.log("javascript is running !!!!!!!!")
// let name = "david";
// var  firstNaame = "clarisse";
// const age = 25;
// // age = 67;   //Error assign value to constant value
// console.log(`your name is : ${name}`)
// console.log(`your name is : ` + name)

// // vairable  can start with number like 10,89997
// // 2.  vairable  can not be kyword on reserved WebTransportDatagramDuplexStream,  like , if, while  ...\
// // 3. vairable does not allow white space  first Name  like this 
// // instead whit like  firstNaame 0r first_Name 
// //  vairable is case sensetive
// // variable can not 
// //  examples \
// const templeture =  45;
// console.log(typeof templeture);
// let isActive = true;
// console.log(typeof isActive);
// let myNumber =  20;
//  console.log(typeof myNumber);
//  let myCounry;
//  console.log(typeof myCounry);
//  let selectColor =  null;
//  selectColor= "blue";
//  console.log(typeof  selectColor)
// //  non - primitive data type
// // 1. object, 2. array, and 3. function
// let products  = ["T-shirt", "shirts", "jeans", "pillower"];
// // count index. from from 0 up to u
// console.log(products)
// console.log(typeof products[0])
// console.log(typeof products[3]);
// products[0] = "drilles";
// console.log(products)
// console.log(products.length)
// products.sort()
// console.log(products)
// products.push("pantarol")
// console.log(products)
// products.unshift("bags");
// console.log(products)

// // object key values pair
// var person = {
//     names :"Erick",
//     age: 34,
//     isYoung: false

// }
// console.log(person.names)
// console.log(person.age)
// console.log(person.isYoung)
// person["name"]= "perter";
// console.log("Name : " + person["name"])
// console.log("young : " + person["isYoung"])
// // 3. function
// function greatings(name){
// console.log(`Hello, ${name}`);
// }
// console.log(greatings("david"))


// // operations and Expression
// // content
// // arithematic(+,-, *, %, //), comparision,  logical. Assignment operator

// let a = 456;
// let b= 45;
// console.log(`sum = ${a + b} `)
// console.log(`dif = ${a - b} `)
// console.log(`product= ${a * b} `)
// console.log(`reminider= ${a % b} `)
// //  comparision operators
// const capacity = 69;
// const length =  "69";
// const c = 20;


let age = 22;
let id = 245767688868687687;
let isIdValid = id.char(0) === 2 ? console.log("this id is validy for election") : console.log("this id is invalid for election")
let isVoted = age >= 18 
    ? `This person is allowed to vote at age ${age}`
    : `This person is NOT allowed to vote at age ${age}`;

console.log(`election status : ${isVoted} + " " + ${isIdValid} ` );

