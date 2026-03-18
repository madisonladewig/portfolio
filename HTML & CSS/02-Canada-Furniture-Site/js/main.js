var myModal = document.querySelector(".overlay");
var closeBtn = document.querySelector("#close");
var lockBody = document.querySelector('body');

if (closeBtn){
  closeBtn.addEventListener("click", function() {
    myModal.style.display = "none";
    lockBody.classList.toggle('hide');
  });
}

  

// didn't do all since don't want anchors in modal affected
const anchors = document.querySelectorAll('nav li a');

anchors.forEach(anchors => {
    anchors.addEventListener('click', function(event) {
        event.stopPropagation();
        event.preventDefault();
        lockBody.classList.toggle('hide');
        myModal.style.display = "flex";
    });
});

//nav
const navAnchors = document.querySelectorAll('section a');

navAnchors.forEach(anchors => {
    anchors.addEventListener('click', function(event) {
        event.stopPropagation();
        event.preventDefault();
        lockBody.classList.toggle('hide');
        myModal.style.display = "flex";
    });
});


// accordion
const toggleButtons = document.querySelectorAll('.toggle-btn');

toggleButtons.forEach(toggleButton => {
    toggleButton.addEventListener('click', function(event) {
        event.stopPropagation();
        this.nextElementSibling.classList.toggle('expanded');
        this.nextElementSibling.classList.toggle('collapsed');
    });
});

//Time left:
let currentTime = 6;
let timer = null;

let timerFunction = () => {

    timer = setInterval(() => {
      currentTime -= 1;
      
      updateTimerOnScreen();

      if (currentTime <= 0) {

        //Stop the timer; don't want it to repeat
        clearInterval(timer);

        //Go to homepage
        window.location.href = "index.html";
      }

    }, 1000)
  }

let updateTimerOnScreen = () => {

  let timerElement = document.querySelector(".timer-class");

  timerElement.innerText = currentTime;

  console.log(timerElement);

}




