let btn = document.querySelector("#btn");
let input = document.querySelector("#input");
let list = document.querySelector("#list");

let editElement = null;

btn.addEventListener("click", () => {

  if (editElement) {
    editElement.innerText = input.value;
    btn.innerText = "Add Task";
    editElement = null;
  } else {
    list.innerHTML += `
    <div class="main">
      <li>${input.value}</li>
      <div>
        <button onclick="editItem(this)">Edit</button>
        <button onclick="deleteItem(this)">Delete</button>
      </div>
    </div>`;
  }

  input.value = "";
});

function editItem(button) {
  let li = button.parentElement.previousElementSibling;

  input.value = li.innerText;
  editElement = li;

  btn.innerText = "Update";
}

function deleteItem(button) {
  button.parentElement.parentElement.remove();
}
