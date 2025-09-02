//cbs hofs closures
//cbs-- ek aisa function jo ap kisi aur function me pass krte ho future mein chalane ke lie 
/*
function abcd(val){
  val();
}

abcd(function(){});
*/

//hofs --ek aisa function jo accept kre ek fnc as a function ya fir return kre ek aur function ,aise function ko khete hai hofs
/*
function abcd()
{
   return function(){

   }
}

abcd()
*/
//closuers -> ek aisa function joreturn kre dusra function and jo function return hua hai wo use kre parent function ka koi variable
/*
function abcd(){
  let a = 10;
  return function(){
    console.log(a);
  }
}
*/

/*function callerfnc(fn){
  setTimeout(fn,3000);
}

callerfnc(function(){
  console.log("hey");
})
  */

/*
var arr=[1,2,3,4,5];

var ans=arr.map(function(value)
{
  return value+2;
})
  */
/*
var arr = [1,2,3,4,5,6];
//ek function bnao jo accept kre kya chalana hai hr value pr
function hap(arr,fnc){
  for (var i=0;i<arr.length;i++)
  {
    newarr.push(fn(arr[i]));
  }
  var newarr = [];
}

var ans = hap(arr,function(value){
  return value +2;
})
  */
 //3->

//  function abcd(){
//   let def = 0;
//   return funciion(){
//     console.log(def)
//   }

//  }
// function counter(){
//  let count =0;
//  return function(){
//   count++;
//   console.log(count)
//  }
// }

// var makecount = counter();
// makecount();
// makecount();
// makecount();

//4->
// function abcd(fn,limit){


//   let fn = abcd(fn,3)
// }

// fn();
// fn();
// fn();

// function fnLimiter(fn,limit)
// {
//   let totalCalled = 0;
//   return function(){
//         if (totalCalled<limit)
//     {
//       totalCalled++;
//       fn();
//     }
//   }
// }

// let limiter = fnLimiter(function(){
//   console.log("hey");
// },3);

// limiter();
// limiter();
// limiter();
// limiter();
//5->

