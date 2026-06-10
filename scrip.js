// // type comversion : is changing the data types manually normaly named impliciting
// console.log(Number("2px"));
// console.log(Number("2.5"));
// console.log(parseInt("2.5 "));
// console.log(parseFloat("2.5px"));
// console.log(Number("Number"));
// console.log(+"2.5");
// console.log(typeof String(2));
// console.log(Boolean(NaN));
// //falsey values : null , 0, undefined , "" , NaN
// // else values are true values
// if(-30){
//     console.log("true boolean ")
// }
// else{
//     console.log("false boolean")
// }
// // type coersion  is automatic expliciting or changing datatype
// console.log("3"+7);// onlyb "+" sign that changes from number to string else signs comvert strings to numbers
// console.log("15"-"3")

//functions argument and paramenters
// const add=(a,b)=>{
//     //a & b  (parameters)
//     // are local variable that is declaired and accesed only in a function or loop
//     return a+b
// }
// console.log(add(30,20));// 30 &20 are arguments
// objects
// console.log(obt.age);
// const key = "firstName";
// // console.log(obt[key]);
// kizito.smart = true;
// kizito.old = false;
// // console.log(obt.smart);
// // for (let ob in obt) {
// //     // console.log(typeof obt[ob]);

// //   if (typeof obt[ob] === "function") continue;
// //   console.log(obt[ob]);
// // }
// // call , apply , and binds
//   const meth = function (country) {
//     this.age = 2026 - this.birth;
//     console.log(`${this.firstName} is ${this.age} years old and he is from ${country}`)
//   }
// const kizito = {
//   firstName: "umugwaneza",
//   birth: "2000",

// };

// const ryan = {
//   firstName: "ryan",
//   birth: "2015",
// };

// const chris = {
//   firstName: "bambe",
//   birth: "2005",
// };
// const btn = document.querySelector("button");
// btn.addEventListener("click",meth.bind(ryan,"DRC"))
// meth.apply(chris, ["rwanda"]);

// console.log(chris.age)

// meth.call(kizito,"burundi");

// console.log(kizito.age)
// const timerout = setTimeout(function(){
//     console.log("i run after specified period of time")
// } , 1000)
// clearInterval(timerout)
// const timer = setInterval(function(){
//     console.log(new Date().getTime()-2026)
// } , 2000)
// clearInterval(timer)
// const para = document.querySelector("p");
// let timer =0
// setInterval(function(){
//    para.innerHTML=new Date().toLocaleString()
// },1000)
// const para = document.querySelector("p");
// let time = 5;
// let hours = Math.trunc(time/60);
// let seconds = time%60
// para.textContent=`${hours}:${seconds}`;
// const timer = setInterval(function(){
//     if(time===0){
//         alert("quiz is over")
//         clearInterval(timer)
//     };
// time--;
// let hours = Math.trunc(time/60);
// let seconds = time%60
// para.textContent=`${hours}:${seconds}`;
// },1000)
// first class (is afeature thatin js  enable a function to be treated as regular values of a variable  the ) and higth order functions  (a function that can take another function as an agument or return a function as a regulavalue )
// const str="welcame to intango";
// const makeUpper= function(){
//     return str.toUpperCase()
// } 
// const transFormed=function(fn ,str){
//  return fn(str);
// }
// const newString=transFormed(makeUpper,"welcame to intango2")
// console.log(newString)
//  let arr =[
//     { firstName:"kizito", age : 17 , issmart:true},
//     { firstName:"prince" , age : 16 , issmart:0},
//     { firstName:"bwiza" , age : 14 , issmart:true},
//  ]
//  const arr1= arr.forEach(function(x,z,arr ){
//     console.log(x);
//     console.log(z);
//     console.log(arr);
//  })
//  const newarr=arr.map(function(){
//     return arr[0].age=10; 
//  })
//  const arr4=[1,2,3,4];
//  const fil=arr4.filter(function(n){
//     return arr= [1,2,3];
//  })
//  console.log(fil)
//  console.log (newarr)

// const arr5=[]
// for (let i of arr4){
//     arr5.push(i*2)
// }/ money.forEach(function (_,i) {
//     // console .log(params)
//     // console.log(i)
// })

// console.log(arr5);
// const money = [1000,3000,-200,-100,-500];
// const deposits= money.filter(function (items) {
//     if (items>0) return items
//     console.log(items)
// })
// console.log(deposits);
// const newAmount = deposits.map(function (value){
//     return value*1.2;
// })
// console.log(newAmount);

// console.log(leastMark);
// const improveMarks=leastMark.map(function(value , i , arr){
//     console.log(arr+"improve") 
//     console.log(`"${value}improve`)
// })
// const marks=[20,30,40,60,80,90];
// console.log(marks)
// const greateMark = marks.find(function(value){
//     if(value>50) return value;
// })
// console.log(greateMark);
// const leastMark = marks.filter(function(value){
//     if(value<50) return value;
// })
// solting when we return a value creater then 0 it will sort in asseding order, if you return a vlue less than 0 allay will be soltede in descending order

// // letters.sort(function(a,b){
// //     if( a>b ) return 1;
// //     else return -1;
// // });
//  // easy form
//  letters.sort((a,b)=>b-a) 

// console.log(letters);
// const letters=[9,2,7,6];
// console.log(letters);
// "..." means spread operator
// const letters1 =[...letters]
// console.log(letters1);
// console.log(letters.slice(0,letters.length));
// letters1.splice(1,2 ,30)
// console.log(letters1);
// const no9=letters1.findIndex(function(a){
//     if(a>=9) return a
// })
// console.log(no9);
// console.log(letters1.includes(1))
// console.log
// (letters1.unique());
// const string="kizito";
// console.log(string.toUpperCase());
// console.log(string.toLowerCase());
// console.log(string.replaceAll("i","a"));
// console.log(string.indexOf("i"));
// console.log(string.slice(0,2));
// console.log(string.split());
// console.log(["1","2","3","4"].join())
// try{
//  rszextcyvubi;
// }catch (e){
//  console.log(e)
// }finally{
//     console.log("it alwayz runs ")
// }
// console.log(window);
// window.alert("welcame");
// console.log(window.confirm("welcame"));

// remember to check use of uniqueness 
// use of promises to prevent or solve call back hell problem
// document.querySelector("button").addEventListener("click",function () {
//     console.log("button was clicked");
//     // this is a call back function that 
// })
// // promise example 
// setTimeout(function () {
//     console.log("i run after 3 seconds");

// },3000)
// function timeout(sec){
// return new Promise(function (resolved,rejected) {
//     setTimeout(()=> rejected())
// })
// }
// //they might be pending promide , rejected or resolved 
// Promise.resolve("i full filled promise").then(function (prom) {
//     console.log(prom)
// });
// Promise.reject(new err ("this is rejected ")
// ).catch(function (err) {
//     console.log(err)
// })
// window.navigator.geolocation.getCurrentPosition(function (pos) {
//     console.log(pos)
//  },function (err) {
//     console.log(err)
//  });
//  function promisifyGeolocation() {
//     return new Promise(function(resolved, rejected){
//         window.navigator.geolocation.getCurrentPosition(resolved,rejected);
//     })
//  }
//  promisifyGeolocation()
//   .then(function (pro) {
//     console.log(pro)
//   })
//   .catch(function (err){
//     console.log(`the error is :${err}`)
//   })
//? Type conversion
//? is when we convert from one type to another manually
// console.log(Number("2.5"));
// console.log(parseInt(""));
// console.log(parseFloat("2.5px"));
// console.log(Number("name"));
// console.log(+"45");

// console.log(typeof String(2));

// console.log(Boolean(5));

//?Falsy values:  0 undefined null NaN ''
// if (undefined) {
//   console.log("We have a truthy value");
// } else {
//   console.log("It is a falsy value");
// }

//? Type coersion
//? is when javascript converts from one type to the other behinf the scenes for us
// console.log("2" + 3);
// console.log("3" * "5");

let a = 5;

//? functions
// function addNumbers(a, b) {
//   console.log(a);

//   //? function parameters
//   return a + b;
// }

// for (let i = 0; i <= 3; i++) {
//   console.log(i);
// }

// console.log(a);

// addNumbers(20, 30); //? function arguments

// const calculateAge = function (country) {
//   console.log(this);

//   this.age = 2026 - this.birthYear;

//   console.log(
//     `${this.firstName} is ${this.age} years old and is from ${country}`,
//   );
// };
// calculateAge("zimbabwe");

// //? objects
// const kizito = {
//   firstName: "umugwaneza",
//   birthYear: 2009,
// };

// const chris = {
//   firstName: "bambe",
//   birthYear: 2011,
// };

// const tania = {
//   firstName: "kakimazi",
//   birthYear: 2010,
// };

// // chris.calculateAge();
// //? apply call, bind
// const kizitoArr = ["rwanda"];
// calculateAge.call(kizito, "rwanda");
// console.log(kizito.age);

// calculateAge.call(chris, "DRC");
// console.log(chris.age);

// calculateAge.call(tania, "kenya");
// console.log(tania.age);

// const ryan = {
//   firstName: "shema",
//   birthYear: 2009,
// };

// const calculateAgeRyan = calculateAge.bind(ryan, "Namibia");
// console.log(calculateAgeRyan);

// calculateAgeRyan();
// const key = "firstName";

// console.log(kizito.firstName);
// console.log(kizito[key]);

// kizito.isSmart = true;
// kizito["isOld"] = false;
// delete kizito.isSmart;

// console.log(kizito);

// const btn = document.querySelector("button");
// btn.addEventListener("click", calculateAge.bind(chris, "Namibia"));

// btn.addEventListener("click", );

//? timers
const h1El = document.querySelector("h1");
// const timeout = setTimeout(function () {
//   console.log("I run after 3 seconds");
// }, 3000);
// clearTimeout(timeout);

// const timer = setInterval(function () {
//   console.log(new Date().getTime());
// }, 1000);

// clearInterval(timer);

// setInterval(() => {
//   h1El.textContent = new Date().toLocaleString();
// }, 1000);

// const minutes = Math.trunc(time / 60);
// const seconds = time % 60;
// h1El.textContent = `${minutes}:${seconds}`;

// let time = 5;

// const timer = setInterval(function () {
//   if (time === -1) {
//     alert("The quiz has ended");
//     clearInterval(timer);
//     return;
//   }

//   const minutes = Math.trunc(time / 60);
//   const seconds = time % 60;
//   h1El.textContent = `${minutes}:${seconds}`;
//   time--;
// }, 1000);

//? first class and high order functions
// setTimeout(function() {})

// const sayHello = function () {
//   console.log("Hello");
// };
// console.log(sayHello);
// sayHello();

//? anyonymous function

// const str = "HeLLo THerE I'M stUDyinG JavasRIpT";

// const makeStrLower = function (str) {
//   return str.toLowerCase();
// };
// const replaceEmptySpace = function (str) {
//   const replacedStr = str.toLowerCase().replaceAll(" ", "");
//   return replacedStr;
// };
// const transformString = function (fn, str) {
//   return fn(str);
// };
// const transformedStr = transformString(
//   makeStrLower,
//   "HeLLo THerE I'M stUDyinG JavasRIpT",
// );
// console.log(transformedStr);
// const transformedStr2 = transformString(
//   replaceEmptySpace,
//   "HeLLo THerE I'M stUDyinG JavasRIpT",
// );
// console.log(transformedStr2);

// console.log(str.toUpperCase());

// transformString();

// const arr = [
//   { firstName: "kizito", age: 17, isSmart: true },
//   { firstName: "chris", age: 15, isSmart: false },
//   { firstName: "tania", age: 16, isSmart: true },
//   { firstName: "diandra", age: 14, isSmart: false },
// ];

// const arr1 = arr.forEach(function (x, i, arr) {
//   console.log(x);
//   //   console.log(i);
//   //   console.log(arr);
// });

// console.log(arr1);

// const newArr = arr.map(function (x, i, arr) {
//   return 1;
// });
// console.log(newArr);

// const arr2 = [1, 2, 3, 4, 5];
// [1, 4, 9, 16, 25];

// for (const x of arr) {
//   console.log(x);
// }

const money = [1000, 3000, -200, 100, -300, 400];

// money.forEach(function (_, i) {
//   console.log(`${value} is at index ${i}`);
//   console.log(arr);
// });

const deposits = money.filter(function (value) {
  if (value > 0) return value;
});

// console.log(deposits);

const interestDeposits = deposits.map(function (value) {
  return value + (value * 10) / 100;
});
// console.log(interestDeposits);

// console.log(money);

const firstWithdrawal = money.find(function (value) {
  if (value < 0) return value;
});
// console.log(firstWithdrawal);

const letters = [10, 9, 8, 7];

//! descending order
// letters.sort((a, b) => b - a);

//! ascending order
// letters.sort((a, b) => a - b);

// [9, 10, 8, 7][(9, 8, 10, 7)][(9, 8, 7, 10)][(8, 9, 7, 10)][(8, 7, 9, 10)][
//   (7, 8, 9, 10)
// ];

// console.log(letters);

// console.log(letters);
const arr = [1, 3, 2, 5];
// const arr1 = [...arr];
// console.log(arr1.sort((a, b) => a - b));
// console.log(arr);

// console.log(arr.slice());

// const arr2 = [arr[0], arr[1], arr[2]]

// console.log(...[10, 20, 30]);

//? splice
// const arr3 = [1, 2, 3, 4, 5];
// arr3.splice(2, 2, 30);
// console.log(arr3);

// console.log([1, 2].indexOf(2));
// Array.prototype.unique = function (arr) {
//   console.log(this);

//   return [...new Set(this)];
// };

// const unique = [1, 2, 2, 3, 3, 2, 1, 5].unique();
// console.log(unique);

//? strings
// const firstName = "kizito";
// console.log(firstName.toUpperCase());
// console.log(firstName.toLowerCase());
// console.log(firstName.replaceAll("p", "a"));
// console.log(firstName);

// console.log(firstName.indexOf("i"));
// console.log(firstName.slice(0, 2));

// console.log(firstName.split());

// console.log([1, 2, 3].join());

// erkgjerkngrngg;

// try {
//   // codfkmnnst a = 5;
//   fvjfnvjnnjv;
// } catch (err) {
//   console.log(err);
// } finally {
//   console.log("I will always run");
// }
// krkr;
// console.log("javascript is fun");

// console.log(window);

// alert("fjfn  ");

// document.querySelector;

// console.log(window.confirm("Are you sure you want to delete"));

//? timers

//? callback hell
// setTimeout(() => {
//   console.log("I will run after 1 second");
//   setTimeout(() => {
//     console.log("I will run after 2 seconds");
//     setTimeout(() => {
//       console.log("I will run after 3 seconds");
//       setTimeout(() => {
//         console.log("I will run after 4 seconds");
//         setTimeout(() => {
//           console.log("I will run after 5 seconds");
//           setTimeout(() => {
//             console.log("I will run after 5 seconds");
//             setTimeout(() => {
//               console.log("I will run after 5 seconds");
//               setTimeout(() => {
//                 console.log("I will run after 5 seconds");
//                 setTimeout(() => {
//                   console.log("I will run after 5 seconds");
//                 }, 1000);
//               }, 1000);
//             }, 3000);
//           }, 1000);
//         }, 1000);
//       }, 1000);
//     }, 1000);
//   }, 1000);
// }, 1000);

// function hey() {}
// hey();

// document.querySelector("button").addEventListener("click", function () {
//   console.log("The button was clicked");
// });

// setTimeout(function () {
//   console.log("I run after 3 seconds");
// }, 3000);

//! Promises

//? Pending
//? fullfilled
//? rejected

//? Promisfying
// function timeout(sec) {
//   return new Promise(function (resolve, reject) {
//     setTimeout(() => resolve(), sec * 1000);
//   });
// }

// timeout(3)
//   .then(function () {
//     console.log("I run after 3 seconds");
//   })
//   .catch(function (err) {
//     console.log(`😡😡😡Error occured: ${err.message}`);
//   });

// timeout(1)
//   .then(function () {
//     console.log("I run after 1 second");
//     return timeout(1);
//   })
//   .then(function () {
//     console.log("I run after 2 seconds");
//     return timeout(1);
//   })
//   .then(function () {
//     console.log("I run after 3 seconds");
//     return timeout(1);
//   })
//   .then(function () {
//     console.log("I run after 4 seconds");
//     return timeout(1);
//   })
//   .then(function () {
//     console.log("I run after 5 seconds");
//   });

// Promise.resolve("I'm a fullfilling promise").then(function (res) {
//   console.log(res);
// });

// Promise.reject(new Error("You're commiting a huge crime")).catch(
//   function (err) {
//     console.log(`⛔⛔${err.message}`);
//   },
// );

// Promise.reject(function () {
//   console.log("I'm being rejected");
// }).catch((err) => console.log(`${err}`));

// navigator.geolocation.getCurrentPosition(
//   function (pos) {
//     console.log(pos);
//   },
//   function (err) {
//     console.log(err);
//   },
// );

// function promsifyGeolocation() {
//   return new Promise(function (resolve, reject) {
//     navigator.geolocation.getCurrentPosition(resolve, reject);
//   });
// }

// promsifyGeolocation()
//   .then((pos) => console.log(pos))
//   .catch((err) => console.log(`⛔⛔ ${err.message}`));

// const URL = `https://restcountries.com/v3.1/name/rwanfda`;

// fetch(URL)
//   .then((response) => {
//     console.log(response);
//     if (!response.ok) throw new Error("Failed to fetch");

//     return response.json();
//   })
//   .then((data) => console.log(data))
//   .catch((err) => console.log(`⛔ ${err}`));

const URL = `https://restcountries.com/v3.1/name/rwanda`;
async function fetchData() {
  try {
    const response = await fetch(URL);
    if (!response.ok) throw new Error("Failed to fetch");
    console.log(response);

    const [data] = await response.json();
    console.log(data);
  } catch (err) {
    console.log(`⛔ ${err}`);
  }
}
fetchData();

//! AJAX: Asynchornouse JavaScript And Xml

//? destructuring
// const arr5 = [1, 2, 3, 4, 5];
// const [d, b, ...rest] = arr5;
// console.log(arr5[0]);
// console.log(d, b);
// console.log(rest);

// const {
//   name: firstName,
//   age: years,
//   birthYear = 2010,
// } = { name: "jeremiah", age: 16 };
// console.log(firstName, age, birthYear);
// const URL = `https://restcountries.com/v3.1/name/tanzania`;
// fetch(URL)
//     .then((Response) => {
//         if(!Response.ok) throw new Error("samething went wong");
        
//         return Response.json()
//     })
//     .then((x) => console.log(x))
//     .catch((err) => console.log(err))
// const URL = `https://restcountries.com/v3.1/name/tantrcyvubzania`;
// async function fetchdata() {
//     try{
//     const Response = await fetch(URL);
//     console.log(Response);
//     const data= await Response.json();
//     console.log(data);
//     }catch(err){console.log("the error occured")}
// }
// fetchdata()
//! ajax :asyncolonouse javascript and xml(.json) 