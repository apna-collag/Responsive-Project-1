//var arr=[1,1,1,1,1,1,1,2,2,2,2,2,3,3,3,4,4,4];

//var ans=[...new Set(arr)];

//console.log(ans);


//var arr=[10,5,3,9,4,7,5,1,3];
//unique
//sort array descending order
//1st arr[1]

//var ans =arr.sort(function(a,b)
//{
  //return b-a;
//})

//console.log(arr[1]);

//var arr=[1,5,4,85,42,6,45,8,4,7,8,4];

//console.log([...new Set(arr)].sort(function (a,b)
//{
  //return b-a;
//})[1]);

var arr=[1,7,5,4,2,3,6,8,47,4];

var arr2=[];

for (var i=arr.length-1;i>=0;i--)
{
  arr2.push(arr[i]);
}
console.log(arr2) ;