const photoInput = document.querySelector(".photoInput");
const titleInput = document.querySelector(".titleInput");
const button = document.querySelector("button");
const card = document.querySelector(".card");

button.onclick = function () {

    if(photoInput.value === "" || titleInput.value === ""){
        alert("Поле пустое");
        return;
    }

    card.innerHTML = `
        <img src="${photoInput.value}">
        <h2>${titleInput.value}</h2>
    `;
}