const student = {
    name:"harshitha",
    age:23,
    eng:95,
    phy : 97,
    math: 88,
    getAvg(){
        console.log(this)  // student object
        let avg = (this.eng + this.math + this.phy)/3;
        console.log(avg);
    }

    //if this keyword is not used , then it getAVg() cannot be accessed outside the scope

}

student.getAvg();  // by using the this we can accessed student method outside the scope



function getAvg(){
    console.log(this);
}     //window object (higher level object , browser object)


console.log(window);
window.alert("hello");



const sum = (a,b)=>{

    console.log(a+b);
}


console.log(sum(5,6));


const cube = (n) =>{
    return n* n 
}

console.log(cube(2));


const hello = () =>{
    console.log("hello");
}



//implicit


const mul = (a,b) =>{
    a * b;
}


//set Timout (function/callback , timeout) -> window object function / inbuilt functions


console.log("hi there!");

setTimeout(()=>{
   console.log("Apna college!");
},4000);

console.log("Welcome to");


//set Interval(function callback , timeout)

let id = setInterval(()=>{
    console.log("Apna college");
},2000);

console.log(id);
clearInterval(id)



//this with Arrow functions

//NF : scope depends on the calling object
//AF : scope of the parent /lexical scope is used


const student1 = {
    name:"harshitha",
    age:23,
    eng:95,
    phy : 97,
    math: 88,
    prop : this,   //window object // global scope  -- for object , this is window object

    getName: function(){   // for the functios the this will be the calling object(student)
        return this.name;
    },

    getMarks: () =>{
        console.log(this);  // for the arrow functions the scope will be the global / lexical (means the calling object is student1 , but the student1 scope is lexical scope)
        return this.marks;   
    },

    getInfo1: function(){
        setTimeout(()=>{
            console.log(this);  //student
        },2000);
    },

    getInfo2: function() {
        setTimeout(function(){  //window object called 
            console.log(this);  //window object 
        },2000);  //while getInfo2 logs window because a normal function called by setTimeout gets this as the global object.
    }

}    