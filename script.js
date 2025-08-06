function display(p) {
    document.getElementById("result").value += p;
    
};

function calculate() {
    const p = document.getElementById("result").value;
    const q = eval(p);
    document.getElementById("result").value = q;
};

function clearScreen() {
    document.getElementById("result").value = "";
};

function squaredisplay() {
    const p = document.getElementById("result").value;
    document.getElementById("result").value = p ** 2;
};

function squarerootdisplay() {
    const p = document.getElementById("result").value;
    document.getElementById("result").value = Math.sqrt(p);
};

function cubedisplay() {
    const p = document.getElementById("result").value;
    document.getElementById("result").value = p ** 3;
};

function cuberootdisplay() {
    const p = document.getElementById("result").value;
    document.getElementById("result").value = Math.cbrt(p);
};


function sin() {
    const p = document.getElementById("result").value;
    const sinValue = Math.sin(p * (Math.PI/ 180)); // convert degrees to radians
    document.getElementById("result").value = sinValue;
};

function tan() {
    const p = document.getElementById("result").value;
    const tanValue = Math.tan(p * (Math.PI/ 180)); // convert degrees to radians
    document.getElementById("result").value = tanValue;
};

function cos() {
    const p = document.getElementById("result").value;
    const cosValue = Math.cos(p * (Math.PI/ 180)); // convert degrees to radians
    document.getElementById("result").value = cosValue;
};

function CE() {
    const p = document.getElementById("result").value;
    document.getElementById("result").value = p.slice(0, -1);
}