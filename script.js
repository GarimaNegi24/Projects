// -------------------- Always load Home on refresh --------------------
document.addEventListener("DOMContentLoaded", function () {
  // Initialize Locomotive Scroll first
  const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
  });

  // Scroll to top/Home on page load
  if (window.location.hash) {
    history.replaceState(null, null, window.location.pathname); // remove hash
  }
  scroll.scrollTo('#header'); // scroll to top/home using Locomotive

  // -------------------- Tab switching --------------------
  const tablinks = document.querySelectorAll(".tab-links");
  const tabcontents = document.querySelectorAll(".tab-contents");

  tablinks.forEach(link => {
    link.addEventListener("click", function () {
      // remove active classes
      tablinks.forEach(l => l.classList.remove("active-link"));
      tabcontents.forEach(c => c.classList.remove("active-tab"));

      // add to clicked + target content
      this.classList.add("active-link");
      document.getElementById(this.dataset.tab).classList.add("active-tab");
    });
  });

  // -------------------- Side Menu --------------------
  const sidemenu = document.getElementById("sidemenu");

  function openmenu() {
    sidemenu.style.top = "0"; // Slide down
  }

  function closemenu() {
    sidemenu.style.top = "-50vh"; // Slide up (hidden)
  }

  // Close menu and scroll smoothly when clicking a link
  const menuLinks = sidemenu.querySelectorAll("a");
  menuLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      closemenu();
      scroll.scrollTo('#' + targetId); // smooth scroll using Locomotive
    });
  });

  // -------------------- Google Sheet Form --------------------
  const scriptURL = "https://script.google.com/macros/s/AKfycbyujRuBmU_KD3OJifBFMyjakluCMqbm43sKBUtsikF-K_Dwr90F-3E_Rlw0bDoY8c8u/exec";
  const form = document.forms["submit-to-google-sheet"];
  const msg = document.getElementById("msg");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      fetch(scriptURL, { method: "POST", body: new FormData(form) })
        .then((response) => {
          msg.innerHTML = "Message sent successfully";
          setTimeout(() => { msg.innerHTML = ""; }, 5000);
          form.reset();
        })
        .catch((error) => console.error("Error!", error.message));
    });
  }

  // Expose open/close menu functions globally if needed
  window.openmenu = openmenu;
  window.closemenu = closemenu;
});