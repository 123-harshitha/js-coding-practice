

// let promise = new Promise((resolve, reject) =>{
//     console.log("Iam a Promise!");
//     // resolve("the promise is full filled!") ; //pending
//     resolve("the promise is full filled!") ;  //full filled state

//     // reject("Some Error Occured!");  Rejected
// });

//In general Programming / Application will create the promise we will handle it:

//  function getData(DataId, getNextData){
//     return new Promise((resolve, reject)=>{
//         setTimeout(()=>{
//             console.log("data", DataId);
//             resolve("success!");
//             if(getNextData){
//                 getNextData();
//             }
//         },2000);
//     });
// }

/**
let result = getData(123)
 //starting output :undefined
Promises.js:16 data 123  // After 2 sec
result (status)
Promise {<fulfilled>: 'success!'}[[Prototype]]: Promise[[PromiseState]]: "fulfilled"[[PromiseResult]]: "success!"
 */


const getPromise= ()=>{
    return new Promise((resolve , reject) => {
        console.log("Iam the promise!");
        //  resolve("success");

        reject("error");
    });
}


let promises = getPromise();
promises.then((res)=>{
    console.log("promises full filled", res);
});

promises.catch((err)=>{
    console.log("The error occured:", err);
});








