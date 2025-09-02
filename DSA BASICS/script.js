let arr = [1,1,0,1,2,0,1,0,2,1,1];
let i = 0;
let j = 0;
let k = arr.length - 1;
function swap(arr,a,b)
{
  let temp = arr[a];
  arr[a] = arr[b];
  arr[b] = temp;
}
while(i<k)
{
  if (arr[i] == 0)
  {
    swap(arr,i,j);
    i++;
    j++;
  }
  else if (arr[i] == 2)
  {
    swap(arr,i,k);
    k--;
  }
  else
  {
    i++;
  }
}
console.log(arr);
