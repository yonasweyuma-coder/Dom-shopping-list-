// when I enter name of item and click the add item button the name should be forwarded to the bottom 
// remove the item if i clicked the delete button beside it 
// when add item button is clicked delete button should appear 

const addButton = document.querySelector('#btn');
const lists = document.querySelector('#list');
const item = document.querySelector('#item');

function additem() {
    const Itemvalue = item.value;

    if (Itemvalue === "") {
        return;
    }

    item.value = "";

    const li = document.createElement("li");
    const span = document.createElement("span");
    const button = document.createElement("button");

    li.append(span, button);
    span.textContent = Itemvalue;
    button.textContent = "Delete";

    lists.appendChild(li);

    button.addEventListener("click", () => {
        li.remove();
    });
}

addButton.addEventListener("click", additem);
