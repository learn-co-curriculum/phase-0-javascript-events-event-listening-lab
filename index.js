function addingEventListener() {
  const input = document.getElementById('button');

  function clickAlert() {
    alert('Hee hee, that tickled!!');
  }

  input.addEventListener('click', clickAlert);
}

addingEventListener();