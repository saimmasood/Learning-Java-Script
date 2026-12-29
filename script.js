console.log("HEllo");


let x=10;
x=20;

console.log(x);

const y=20;
// y=10;   will give error becaue it const
console.log(y);

console.log(typeof y);  // to show the data type , js uses numbers for both integers and float



console.log(5**5);   //5 to the squre 5

console.log(5=='5')  // will be true  , linient , check after typecasting
console.log(5==='5') // will be false , becaue it checks strictly 



let name="Saim";
let age=20;


console.log(`my name is ${name} and my age is ${age}`);



if(name){                       // instead of name==true we use just truthy values like this
    console.log("Name exists");
}
else{
    console.log("name doesn't exist");
}





// Value	Result in condition
// false	Falsy
// 0	Falsy
// ""	Falsy
// null	Falsy
// undefined	Falsy
// NaN	Falsy
// Almost everything else is truthy, including "false" and [].





function greeting(){
    console.log("Hello");
}

greeting();


function sum(a,b=1){    // b is a default parameter, if i dont send it , it will automatically be concidered as 1

    return a+b;
}

let result=sum(1,2);
console.log(result);




// let and const both are block scoped , jsut like in c++



//arrays are like the lists in pyhton and the same way they are mutable

let arr=[1,2,3,"saim","here"];


arr.push("appended");   // just like append

arr.pop()     // will remove the last element

arr.unshift("add_at_start");  // add at start
arr.shift()     // remove from start

for (let i=0; i < arr.length ;i++){    // function to get the length
    console.log(arr[i]);                                              // looping through and printing
}

for (let i of arr){
    console.log(i);              // like python we can directly map on the array with ( "of" )
}

console.log(arr.includes("saim"));     // return true or false , depending on if the element exists in the array
console.log(arr.indexOf("saim"));      // returns the index of saim element if it exists





