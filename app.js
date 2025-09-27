let inp = document.querySelector("input");
let ul = document.querySelector("ul");
let addBtn = document.querySelector(".add-btn-glass");

addBtn.addEventListener("click", function () {
    if (inp.value.trim() === "") return;

    let item = document.createElement("li");
    item.classList.add("list-item-glass", "fade-in-up");

    let span = document.createElement("span");
    span.innerText = inp.value;
    span.classList.add("text-base");
    item.appendChild(span);

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete-btn-glass");

    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value = "";
});

ul.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-btn-glass")) {
        const listItem = e.target.parentElement;
        listItem.classList.add('removed');
        listItem.addEventListener('transitionend', () => {
            listItem.remove();
        });
    } else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.classList.toggle('completed');
    }
});