//  Factorial
// function factorial (n){
//     if(n === 1){
//         return 1;
//     }    
//     return n * factorial(n-1);
// }

// console.log(factorial(5));


// Array Destructuring
// let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

// const [first, second, third="Peach", ...rest] = fruits;

// console.log(first);  
// console.log(second); 
// console.log(rest);   


// Object Destructuring
// let student = {
//   name:"Almas",
//   age:20,
//   rollNo:10000,
//   contact:"03847385",
//   skills:["Cooking","Coding","Reading Books"]
// }

// const {name,age, ...restObj} = student;
// console.log(age);
// console.log(restObj);


// Mutation
// const user = { name: "Ruhama", age: 10 };
// user.age = 11;  
// console.log(user); 

// Function Local State
// function myFunction() {
//   let count = 0; 
//   count += 1;
//   return count;
// }

// Lexical Scope
// function outer() {
//   let a = 10;

//   function inner() {
//     console.log(a); 
//   }

//   inner();
// }

// outer();


// Closure 
// function createCounter() {
//   let count = 0;

//   function update() {
//     count++;
//     console.log(count);

//   }

//   return update;

// }


// let count1 = createCounter()
// count1();


// Call Back and HOF
// const square = (n) => n * n;
// const double = n => n * 2;

// const calculate = (n, cb) => {
//   let result = cb(n);
//   return result;
// }

// let result1 = calculate(5, square);
// let result2 = calculate(5, double);
// console.log(result1);
// console.log(result2);


////////////////////////// Destructuring


// let arr = ["Ruhama", "Ayesha", "Hooria", "Arisha", "Fatima", "Maheen"];

// let st1 = arr[0] /// triditional way
// let st2 = arr[1]
// let st3 = arr[2]

// const [st1,st2,st3,st4,st5,st6,st7=7] = arr;
// console.log(st4); //Arisha
// console.log(st7);

// const [st1,st2,st3,...st4] = arr;
// console.log(st2);
// console.log(st4);


// const [,,, st4,,st6] = arr;
// console.log(st4);
// console.log(st6);


// let student = {
//   name:"Ruhama",
//   age:10,
//   rollNo:10000,
//   contact:"03847385",
//   skills:["cooking","sleeping","teaching","coding","eating","drinking"]
// }

// const {name,age,rollNo,contact,skills,role="user"} = student;

// console.log(contact);
// console.log(skills);
// console.log(role);
// console.log(fname);

// const {name,rollNo,age,skills,contact,role="user"} = student;
// const {name,rollNo} = student;
// console.log(rollNo);


//  const {name,age, ...restObj} = student;
// console.log(age);
// console.log(restObj);



// Custom Iterator
// const customIterator = (arr) =>{
//   let index = 0;

//   return {
//     next: function (){
//       if (index < arr.length){ 
//         return {value: arr[index++], done: false}
//       } else{
//         return {value: undefined, done: true}
//       }
//     }
//   }
// }

// const iterator = customIterator(["Almas", "Javeria", "Areesha", "Maida"]);
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());

// Generator Fucntion
// function *nestedGen(){
//   yield "Biryani"
//   yield "Roll"
//   yield* ["Pizza", "Fries", "Pasta", "Chowmein"]
//   yield "Cold drink"
// }
// const generator = nestedGen();
// let result = generator.next()
// while (!result.done){
//   console.log(result);
//   result = generator.next();
// }

// function* g1() {
//   yield 1;
//   return 42;
// }
// function* g2() {
//   const res = yield* g1(); 
//   yield res;
// }
// const generator = g2()
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());


// DOM
let button = document.getElementById("btn");
let text = document.getElementById("text");
button.addEventListener("click", () => {
    if (text.innerText === "Hello World") {
        text.innerText = "Almas Kanwal";
    } else {
        text.innerText = "Hello World";
    }
});

// Counts
// let count = document.getElementById("count");
// let number = 0;

// function increase(){
//     number++;
//     document.getElementById("count").innerText = number
// }

// function decrease(){
//     number--;
//     document.getElementById("count").innerText = number
// }



// ================================ Practice ================================

// Q1: Ek function banao jo do numbers le aur unko add kare, lekin result ek callback function ko bheje.

// // HOF (addNumbers)
// const addNumbers = (a, b, cb) => {
//   let sum = a + b;
//   cb(sum);
// }

// // Callback Fucntion (printResult)
// const printResult = (result) => {
//   console.log(`Result: ${result}`);
// }

// addNumbers(100,10, printResult);


// Q2: Ek function likho jo ek array aur ek callback le, aur har element pe callback apply kare

// const allElementCb = (cb) => {
//   let array = ["A", "B", "C", "D", "E", "F"];
//   for(let i = 0; i < array.length; i++){
//     cb(array[i], i)
//   }
// }

// const arrayCollect = (res, idx) => {
//   console.log(`${res} at ${idx} index`);
// }

// allElementCb(arrayCollect);




