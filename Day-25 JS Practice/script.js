// 1->
// function barbarchalao(fn,time){
//   setInterval(fn,time);
// }

// barbarchalao(function(){
//   console.log("Hello");
// },2000)

// 2->
// function greetkaro(greeting){
//     return function(name){
//       console.log(`${greeting} ${name}`);
//     }
// }

// var greetingfnc = greetkaro("Hello");
// greetingfnc("Harsh");
// greetingfnc("Harshit");
// greetingfnc("Horshit");

// var spanishfnc = greetkaro("Hola !")
// spanishfnc("Harshit");
// spanishfnc("Horshit");
// 3->
// function greetSetup(greeting){
//   return function(name){
//     console.log(`${greeting} ${name}`)
//   } 
// }

// var indianGreeter = greetSetup("Namaste");
// indianGreeter("Harsh");

// var spanishGreeter = greetSetup("Hola!")
// spanishGreeter("Ilia");
// 3->
// function onlyOnceCaller(cb)
// {
//   let executed = false;
//   return function(){
//     if (!executed)
//     {
//       executed = true;
//       cb();
//     }
//     else
//     {
//       console.error("already executed once");
//     }
//   };
// } 
// var newfnc = onlyOnceCaller(function(){
//   console.log("ran");
// })

// newfnc();
// newfnc();
// newfnc();

function throt (fn,delay){
  let lastCall = 0;
  return function(){
    let current = Date.now();
    if (current - lastCall >= delay)
    {
      lastCall = current;
      fn();
    }
  }
}

var newfnc = throt(function(){
  console.log("Will run in 2 seconds");
},2000)

newfnc();
newfnc();