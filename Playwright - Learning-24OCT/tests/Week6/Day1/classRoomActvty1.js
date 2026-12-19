"use strict";
// Public method
class Maths {
    add() {
        console.log("Addition");
    }
    // Private method
    sub() {
        console.log("Subtraction");
    }
    // Protected
    _mul() {
        console.log("Multiplication");
    }
}
let obj = new Maths();
obj.add();
obj.sub();
obj._mul();
