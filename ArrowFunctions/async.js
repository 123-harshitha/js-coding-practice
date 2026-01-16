const { reject } = require("async");

console.log("one!");
console.log("two!");

function hello1(){
    console.log("hello world!");
}

setTimeout(hello , 2000);


console.log("Three");

//Callback functions

function sum(a,b){
    console.log(a+b);
} 

function calculator(a,b, callback){
    callback(a,b);
}


calculator(2,3,sum);


((a,b) =>{
    console.log(a+b);
})(1,2);


const hello = () =>{
    console.log("hello world!");
}


setTimeout(hello ,3000);



//callback hell (nested loops )


function getData(dataId) {
    console.log("data:" , dataId);
}

console.log(getData(1));


//if takes 2sec to get the data from the database
function getData1(dataId) {
    setTimeout(()=>{
    console.log("data:" , dataId);
   },2000);
}


//obtain the data1 first after 2sec delay --> next data2 after 2sec delay --> next data3
//use the callback

function getData2(dataId , getNextData){
     //2s

     setTimeout(()=>{
        console.log("data: ", dataId);
        if(getNextData){
            console.log(getNextData);
        }
     },2000);
}

getData2(1, ()=>{
    getData2(2, ()=>{
        getData2(3)     //callback hell __> if it is used in the real life

        
    }) ;
});


//to solve Callback hell --> promises used:


let promise = new Promise((resolve, reject) =>{
    console.log("Iam a Promise!");
     
});



function async1(){
    return new Promise
}
















