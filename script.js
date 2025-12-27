/*const special = document.getElementById("special-item");

console.log(special);
special.style.color="red";

const classSelector = document.getElementsByClassName("fruit");

console.log(classSelector);
for(let element of classSelector){
    console.log(element.textContent);
    
}
const fristQuery = document.querySelector(".fruit");

console.log(fristQuery);

fristQuery.style.backgroundColor = "yellow";
*/

const content = document.getElementById("special-item");
console.log(content);
content.innerHTML = "<strong>Trying</strong> Content updated";
//color change
//content.style.color = "red";
const box = document.getElementById("demo-box");
console.log(box);
console.log(box.innerHTML);
box.innerHTML = box.innerHTML + "<p>Added content</p>";
console.log(box.innerHTML);




