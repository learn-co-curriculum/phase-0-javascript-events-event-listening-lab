function addingEventListener() {
  const btn = document.querySelector("#button");
  btn.addEventListener("click", function () {
    alert("I was clicked!");
  });
}

addingEventListener();
