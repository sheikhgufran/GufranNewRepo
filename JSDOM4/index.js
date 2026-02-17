
// setTimeout(function() {
//     console.log('third');
// }, 3000)
// function sync() {
//         console.log('first');
//     }
    
//     sync();
    
//     console.log('second');
    
    // let meraPromise1 = new Promise(function(resolve, reject) {
    //     setTimeout(function() {
    //         console.log('I am inside Promise1');
    //     }, 5000);
    //     // resolve(2233);
    //     reject(new Error('Bhaisahab Error aaye hai'))
    // });

    // meraPromise1.then((value) => { console.log(value)}, (error) => { console.log("Recieved an Error")});

    // let meraPromise2 = new Promise(function(resolve, reject) {
    //     setTimeout(function() {
    //         console.log('I am inside Promise2');
    //     }, 3000);
    //     // resolve(2233);
    //     // reject(new Error('Bhaisahab Error aaye hai'))
    // });

    // console.log('Pehla');

    let waadaa1 = new Promise(function(resolve, reject){
        setTimeout(() => {
            console.log('settimeout1 started');
        }, 2000);
        resolve(true);
    })


    let output = waadaa1.then(() => {
        let waadaa2 = new Promise(function(resolve, reject) {
            setTimeout(() => {
                console.log('settimeout2 started');
            }, 3000);
            resolve("waada 2 resolved");
        })
        return waadaa2;
    }) 
    output.then((value) => console.log(value));
