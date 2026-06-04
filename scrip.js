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
console.log(window);
window.alert("welcame");
console.log(window.confirm("welcame"));

// remember to check use of uniqueness 
