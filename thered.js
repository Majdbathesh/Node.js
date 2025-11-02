const arr =[0,1,2,0,3,0,4];

let zero = 0;
for (let i=0;i<arr.length;i++){
    zero+=(arr[i]===0) ? 1 : 0 ;
}
console.log(zero);