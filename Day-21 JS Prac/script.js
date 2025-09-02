//console.log("Hello,Javascript!");
//console.warn("Hello World");
//console.error("Hello World");
//console.info("Hello World");
//console.table({name:'harsh',age:36})

//console.log(35*2-(10/2)+7);


//console.log(typeof"123");
//console.log(typeof 123);
//console.log(typeof null);
//console.log(typeof true);


//var a=12;
//var b=13;


//a=a+b;
//b=a-b;
//a=a-b;


//c=a;
//a=b;
//b=c;

//[a,b]=[b,a];

//console.log(a);
//console.log(b);

//console.groupCollapsed("Aaj ka hisaab");
//console.log("daal chawal 50");
//console.log("nimbu pani 20");
//console.log("petrol 100");
//console.groupEnd();


//const obj={
  //name:"harsh",
  //age:26,
  //email:"test@example.com",
//}

//obj.age=32;
//console.log(obj);

//const obj={
  //name:"harsh",
  //age:26,
  //email:"test@example.com",
//}

//Object.freeze(obj);

//obj.name="harshita";

 
//Number("50")
 //50

//parseInt("50")
 //50

//+"50"

// 50

//let str ="JavaScript";

//console.log(str.includes("Script"));

//console.log(str.indexOf("Script"));

//console.log(str.indexOf("Scriptfsv"));

//console.log(str.indexOf("Script")!== -1 );

//console.log(str.search("Script"));

 //undefined null Nan
 //undefined ->jb variable banaoge value naa do to
 //  jo value by default milegi variable ko wo hai undefined

//example: var a;

//null ka matlab value naa hona

//Nan mathematical invalid conversion gives you Nan
//Nan(Not a Number)

//var arr=[1,2,3,4]

//var ans=arr.map(function(value)
//{
  //return 12;
//})

// map ek naya array bnata hai and us array mei har var element leke aata hai jo map k andar se return hoga

//var arr =[1,2,3,4]

 
//arr.forEach(function(value)
//{
  //console.log(value);
//})

//filter

//var arr=[1,2,3,4];

//var ans = arr.filter(function(value)
//{
  //return false;
//})
//var arr=[1,2,3,4];

//var ans=arr.filter(function(value)
//{
  //return value === 3;
//})


//var ans = arr.filter(function(value)
//{
  //return true;
//})


//reduce->ek array sekoi ek value bnao

//var arr=[1,2,3,4];

//var ans =arr.reduce(function(accumulator,key)
//{
  //return accumulator*key;
//},1)

var arr=[1,2,3,4,5];

var ans=arr.reduce(function(acc,val)
{
  return acc+val;
},0)
