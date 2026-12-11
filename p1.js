let arr=[1,2,3,2,5,6,7,8,4,2,9]
let a=arr.filter((x,i)=>arr.indexOf(x)===i).sort((x,y)=>y-x)
console.log(a[1])
