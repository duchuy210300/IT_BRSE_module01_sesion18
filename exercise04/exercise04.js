let table = document.querySelector(".table");
let text = document.querySelector(".text");
let keys = document.querySelector(".keys");
 let tiel = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
 for(let i = 0; i< tiel.length; i++){
    let letter = tiel[i];
        let button = document.createElement("button");
        button.type = "button";
        button.className = "key";
        button.textContent = letter;
        button.addEventListener("click", function(){
            text.value += letter;
        });
        keys.append(button);
 };
 let deleteButton = document.createElement("button");
 deleteButton.type =  "button";
 deleteButton.className = "delete";
 deleteButton.textContent = "Xóa";
 deleteButton.addEventListener("click", function(){
    text.value = text.value.slice(0,-1);
 });
 deleteButton.addEventListener("dblclick", function(){
    text.value = "";
 });
        keys.append(deleteButton);
