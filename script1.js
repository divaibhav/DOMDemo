

const demoBox = document.getElementById("demo-box");


console.log(demoBox.textContent);
console.log(demoBox.innerHTML);

function applyText() {
    demoBox.textContent = "Updated Content";
}
console.log(demoBox.innerHTML);

function applyHTML(){
    demoBox.innerHTML = "<p>Update by <b>innerHTML</b></p>"
}
