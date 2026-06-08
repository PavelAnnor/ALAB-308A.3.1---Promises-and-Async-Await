const promise = new Promise((resolve, reject)=>{



    let x = 5;
    if(x===5)
        resolve("Sucess")
    else
        reject("failure")
})


promise.then(message)