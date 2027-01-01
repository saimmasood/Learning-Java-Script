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

let pointing_arr =arr;          // didn't create a cope but pointer to the existing array

let copy_arr=[...arr];           // creates a copy , will not refrence to existing array
copy_arr[0]="first_elememt";      // will only change the copy not the original



// ---------------------------------JS Objects-----------------------------------------------------------







let student={
    name:"saim",
    age:20,
    department:"computer science"
};

//    accessing elements of object

console.log(student.name);
console.log(student.department);


// can also use the python way

console.log(student["name"]);
console.log(student["department"]);


// then whats the difference?

// difference comes when the ( key ) is present in some other variable

let name_key="name";

console.log(student[name_key]);    // but student.name_key   will look for the key/property literraly named (name_key) which doesn't exist



student.cgpa=3.58;       // adds an element if already not present
student.age=20.5;      // updates an element if already present

delete student.cgpa;     // deletes an element



let nested_student_object={
    name:"saim",
    degree:"CS",
    semester:5,

    university:{
        name:"UCP",
        campus:"lahore campus"
    }

};


console.log(nested_student_object.name);
console.log(nested_student_object.university.name);        // tracing the path to print the nested name

console.log(nested_student_object["university"]["name"]);    








// array containing objects


let students_array=[
    {
        name:"saim",
        age:20,
        semester:5
    },
    {
        name:"mueez",
        age:22,
        semester:5
    },
    {
        name:"tayyab",
        age: 21,
        semester: 5
    },
    
    {
        name:"usman",
        age:19,
        semester:3
    }
];


for (let s of students_array){
    console.log(s.name);
    console.log(s.age);
    console.log(s.semester);
};

// or 

for (let i=0;i<students_array.length;i++){
    console.log(students_array[i].name);
     console.log(students_array[i].age);
     console.log(students_array[i].semester);
};




account={
    holder_name:"Saim Masood",
    balance:0,

    deposit:function(amount){
        this.balance=this.balance+=amount;
        console.log("New Balance",this.balance);
    }
};

account.deposit(50);





// -----------------------------objects destructing---------------------------------

let{holder_name,balance}=account;

console.log(holder_name)

// to get the variables of your desired names

let {holder_name:saim_account,balance:b} =account;
console.log(saim_account);


// destructing array
let destructing_array=[1,2,3];
let [aa,ab,ac]=destructing_array;


console.log(aa,ab,ac)

let [xx,,zz]=destructing_array;       // skipping elements




//-----------------------------spread operator---------------------


let copy_arr1=[...arr];           // creates a copy , will not refrence to existing array

let arr1=[1,2,3];
let arr2=[4,5,6];

let copy_both=[...arr1,...arr2]     // will add both and copies them to the copy_both


// spread operator can be used everywhere like where you want some other things shallow copy like this:

s={
    name:"saim",
    age:20
}

updated_s={
    ...s,
    department:cs
};




// ------------------rest operators--------------------------

//- Spread: Expands elements or properties.
//- Rest: Collects multiple elements or properties into one variable.




function sum1(...s){
    let sum=0
    for (let i of s){
        
        sum+=i
    
    }
    return sum
}


let result1=sum1(1,2,3,4);
let result2=sum1(1,2,3,4,5,6);

console.log(result1,result2);



let arroy=[1,2,3,4,5];

let [a_var,b_var,...t]=arroy;              // rest operator in array destructing

temp={
    name:"saim",
    roll:1010
};

let {...te}=temp;      // rest operators in object destructing but it will get the values as well as keys





//---------------------------------callbacks----------------------------------------------


function name(){
    print("Saim\n")
};

function abusing(callback){
    console.log("Bullshit")
    callback();
};

abusing(name);




// example
function downloadFile(callback) {
    console.log("Downloading file...");

    callback();
}

function fileDownloaded() {
    console.log("Download completed!");
}

downloadFile(fileDownloaded);



// ------------------functional component------------------------------

function App() {
    var age = 20;

    return (
        <div>
            <h1>My Profile</h1>
            <p>Age: {age}</p>
        </div>
    );
}

function  A(){
    return (
        <div>
            <App/>
        </div>
    )
}




//- Props: Data that a component receives from another component.
//- State: Data that a component manages internally and can change.



// function Student(props) {
//     return (
//         <div>
//             <h2>{props.name}</h2>
//             <p>Age: {props.age}</p>
//         </div>
//     );
// }

// function App() {
//     return (
//         <div>
//             <Student name="Ali" age={20} />
//             <Student name="Ahmed" age={21} />
//             <Student name="Saim" age={20} />
//         </div>
//     );
// }



// function Student(props){
//     return(
//         <div>
//             <h1>{props.name}</h1>
//             <p>{props.age}</p>
//         </div>

//     )
// }

// function App(){
//     return(

//         <div>
//             <Student name="saim" age={20}/>
//             <Student name="Masood" age={55}/>
//         </div>
//     )
// }






//--------------------------------------------------------array methods--------------------------------------------------------


// foreach()            like we were using loops to print arrays , it can be done with foreach()

let numbers=[1,2,3,4,5]

numbers.forEach(function(n){       // function(n)   , n=current element
                                  //A callback function that receives the current element.
    console.log(n);

});


let numbers2=[1,2,3,4,5]

numbers2.forEach(function(n,i){       // function(n)   , n=current element      , i = index of current element , can also add third argument which will then store current array
                                  
    console.log(n," at index: ",i);

});



//-------------array methods with object ,arrays of object--------------


let students = [
    { name: "Ali", age: 20 },
    { name: "Ahmed", age: 21 },
    { name: "Saim", age: 20 }
];

students.forEach(function(student) {
    console.log(student.name);
});





// foreach() vs map()         
// foreach()  Used when you want to perform an operation on each element like (console.log(n*2)). But forEach() itself does not return a new array.  

// map()   Used when you want to transform every element and create a new array.


let num=[1,2,3,4,5]

let new_num =num.map(function(n){
    return n*2;    
});

console.log(new_num)


//   {students.map(function(student, index) {
//    return <h2 key={index}>{student}</h2>;
//  })}
//})}                       For real data, a stable unique student ID is preferable to the array index.
                         // In actual React applications, you should generally give each mapped element a unique key:



// filter() is used to get specific elements from the array based on condition

let filtered_num =num.filter(function(n){
    return n%2===0;                               // filtered_num will get only even values

});



// filtering objects
let st = [
    { name: "Ali", marks: 85 },
    { name: "Ahmed", marks: 45 },
    { name: "Saim", marks: 90 },
    { name: "Usman", marks: 55 }
];

let passedStudents = st.filter(function(s) {
    return s.marks >= 50;
});

console.log(passedStudents);



// find() will return the first element satisfying the condition

let first_find =num.find(function(f){
    return f>3;                            // will return 4 as out num was [1,2,3,4,5]
});



// ------------find with objects----------
let users = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Ahmed" },
    { id: 3, name: "Saim" }
];

let student_result = users.find(function(user) {
    return user.id === 2;
});

console.log(student_result);




//-------------------------reduce() what if you want to combine all elements of an array into a single value?


let price=[10,20,30,100,200]

let totol_price=price.reduce(function(total,element){
    return total+element;
},0);           // 0 is the initial value of the accumulator (accumulative result)







//--------------------------------------modules-------------------------------------





// export {function_name};
// import {function_name} from "./path"

// export default function_name;
// import function_name_of_will from "./path";




//----------------------------------------------DOM (document object model)--------------------------------


// whnever an html page is loaded ,the browser takes the html as a tree like structure ,js dom can manipulate this structure
//JavaScript can use the DOM to:
//- Change HTML content.
//- Change CSS styles.
//- Add or remove elements.
//- Respond to user actions. 

let heading=document.getElementById("heading")      // it will get the element itself i.e h1
heading.innerHTML="Maniputed by js in two steps"

document.getElementById("heading").innerHTML="manipulated by js directly"

//• Use textContent by default whenever you are reading or inserting plain text, especially if the text comes from user input.
//• Use innerHTML only when you intentionally need to inject HTML structure from a trusted source



//<div id="box">Hello <strong>World</strong></div>

let box = document.getElementById("box");

console.log(box.innerHTML);   // Output: "Hello <strong>World</strong>"
console.log(box.textContent); // Output: "Hello World"


// Renders bold text on the page
box.innerHTML = "<em>Hi there!</em>"; 

// Displays the literal tags as plain text: <em>Hi there!</em>
box.textContent = "<em>Hi there!</em>"; 




//-------------------------------changing css------------------------------
heading.style.backgroundColor="blue";
heading.style.marginTon="10px";


heading.style.padding="10px";





//------------------------getting element by class--------

let class1=document.getElementsByClassName("box");

console.log(class1[0]);
console.log(class1[1]);
console.log(class1[2]);

class1[0].innerHTML="box1 by js";


//-----------------------------getting element by tag name-----

let tag=document.getElementsByTagName("div")      // it will select all the divs



//----------by query selector , which will select elements by css selectors given id ,class etc

document.querySelector("#heading");             // will return only the first matching
document.querySelectorAll(".box")                 // will return all the matching, accessed by indexes





//A useful detail: getElementsByClassName() and getElementsByTagName() return live collections. 
// querySelectorAll() returns a static NodeList like a photo graph , when the pages update(by you or any mean,an element is added or deleted)
// the change is not updated in it , unless the query runs again






// chaning the attributes of elemets by js


let image=document.getElementById("photo");
let image_source=image.getAttribute("src");

console.log(image_source);          // output = old.jpg

image.setAttribute("src","new.jpg");         // change the attribute value

image.removeAttribute("alt");              // remove the attribue entirely



// can also do this with normal attribues

image.src = "new.jpg";
image.alt = "New picture";






//------------------------adding and removing css classes-----------------


let changing_class = document.getElementById("heading");

changing_class.classList.add("highlight");


// Method	Purpose
// add()	Adds a class
// remove()	Removes a class
// toggle()	Adds the class if absent; removes it if present
// contains()	Checks whether the class exists


//Instead of manually changing the background, text, buttons, and other elements individually, 
// JavaScript can toggle a CSS class on a parent element. CSS handles the appearance.


heading.classList.add("highlight");

heading.classList.remove("highlight");

heading.classList.toggle("highlight");

console.log(heading.classList.contains("highlight"));










//---------------------------------------creating elements (i.e paragraphs etc)------------------


let para=document.createElement("pragraph");

para.textContent="paragraph created by js dom";

document.body.appendChild("para");










