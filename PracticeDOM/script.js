// let firstelement = document.querySelector("p"); // 1st element
// console.dir(firstelement);


// // let allelements = document.querySelectorAll(".myClass"); // all element
// console.dir(allelements);


// console.dir(document.body.firstChild);

// let div = document.querySelector("div");
// console.dir(div);

// let heading = document.querySelector("h1");


// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText = h2.innerText + " from apna College students"

// let divs = document.querySelectorAll(".box");

// let idx = 1;
// for(div of divs) {
//     div.innerText = `new unique value ${idx}`;
//     idx++;
// }
// divs[0].innerText = "new unique value 1";
// divs[1].innerText = "new unique value 2";
// divs[2].innerText = "new unique value 3";

// let div = document.querySelector("div");
// console.log(div);
// let id = div.getAttribute("id");
// console.log(id);
// let name = div.getAttribute("name");
// console.log(name);
// let para = document.querySelector("p");
// console.log(para.setAttribute("class", "newClass"));

// let div = document.querySelector("div");
// div.style.backgroundColor = "green";
// div.style.backgroundColor = "purple";

// div.style.fontSize = "26px";

// div.innerText = "Hello!";

// let newBtn = document.createElement("button");
// newBtn.innerText = "click me!";
// console.log(newBtn);

// let p = document.querySelector("p");

// p.after( newBtn);

// let newHeading = document.createElement("h1");

// newHeading.innerHTML = "<i>HI, I am new!</i>";

// document.querySelector("body").prepend(newHeading);

// let para = document.querySelector("p");
// para.remove();

// newHeading.remove();


// let newBtn = document.createElement("button");

// newBtn.innerText = "click me!";

// newBtn.style.color = "white";
// newBtn.style.backgroundColor = "red";

// document.querySelector("body").prepend(newBtn);

// //QS2

// let para =document.querySelector("p");

// // para.setAttribute("class", "newClass");


// let btn1 = document.querySelector("#btn1");

// btn1.onclick = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX, evt.clientY);
// }

// btn1.addEventListener("click", (evt) => {
//     console.log("button1 was clicked - handler1");
// })
// btn1.addEventListener("click", () => {
//     console.log("button1 was clicked - handler2");
// })

// const handler3 = () => {
//     console.log("button was clicked - handler3");
// }
// btn1.addEventListener("click", handler3);
// btn1.addEventListener("click", () => {
//     console.log("button1 was clicked - handler4");
// })

// btn1.removeEventListener("click", handler3);


let modeBtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currMode = "light"; // dark

modeBtn.addEventListener("click", () => {
    if(currMode === "light") {
        currMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light");
    } else {
        currMode = "light";
       body.classList.add("light");
       body.classList.remove("dark");
    }

    console.log(currMode);
});