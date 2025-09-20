//console.log("Hello World");
var age = 16;
//console.log(age);

//var age1 = 18;
//console.log(age1);

//const age2 = 20;
//console.log(age2);

//age = 18;
//console.log(age);

/*document.write("Hello World")
document.write("Hello World");
//alert("Hii ");
console.log("I am Aish");*/

let a = 1;

function demoVar() {
    if (true) {
        let x = 10;   // corrected value (removed invalid "me this0")
        console.log(a);  // accessible here
        console.log(x);  // x is accessible only inside this block
    }
    // console.log(x); // ❌ would throw error because x is block scoped
}

demoVar();
