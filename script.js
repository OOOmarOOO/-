let DAM = document.getElementById("DM");
let LIM = document.getElementById("LM");
let par = document.getElementsByClassName("text-paragraph");
let NAV = document.getElementById("main-nav");
let HERO_CONTENT = document.getElementById("hero-content");
let PA = document.getElementById("P");
let ex = document.getElementById("ex");
let timeline = document.querySelector(".timeline");
let hw2 = document.getElementById("hw2");
let hw22 = document.getElementById("hw22");
let hw222 = document.getElementById("hw222");
let formSection = document.querySelector("form");
let up = document.getElementById("up")


DAM.addEventListener("click", function () {
  document.body.classList.remove("light-mode");
  document.body.classList.add("dark-mode");
  const darkModeStyles = `
.dark-mode {
  background-color: #000 !important;
  transition-duration: 2s;
;
}

.dark-mode * {
  color: #fff ;
}
  
.icon-light {
  color: yellow;
  font-size: 35px;
}

.text-title {
  color: yellow;
  font-size: 22px;
  margin-right: 50px;
  margin-top: -40px;
}

#Mopadraat{
color: black !important;
}

#Mopadraaty{
color: white !important;
}

.dark-mode .btn-light {
  background-color: #000 !important;
  color: #006400 !important;
  border:none;
  font-weight: bold;
  border-radius: 6px;
  padding: 10px 25px;
}

.dark-mode .btn-light:hover {
  background-color: #191919ff !important;
  color: #ffffffff !important;
}

#up i{
  color: #000000ff !important;
}


.testimonial {
  background: #ffffffff !important;
}

.dropdown-toggle span {
  color: #000000ff !important;
}

.dropdown:hover .dropdown-toggle span{
  color: #FF8C00 !important;
}

.dropdown:hover .dropdown-toggle::before {
  width: 100%;
}

.dropdown:hover .dropdown-toggle span {
  transform: translateY(-50%) rotate(180deg);
}

/* ===== Dropdown items (Dark Mode) ===== */
/* عادي: أسود */
.dark-mode .dropdown-menu a {
  color: #000 !important;
  background: transparent !important;
}

/* Hover: أبيض */
.dark-mode .dropdown-menu a:hover {
  background: #000 !important;
  color: #fff !important;
}


.carousel-control-prev-icon,
.carousel-control-next-icon {
    color: #ffffffff !important;
}

.dark-mode .navbar {
  background-color: #000 !important;
  color: #fff !important;
}
.dark-mode .navbar a {
  color: #000000ff !important;
}
.dark-mode .navbar a:hover {
  color: #FF8C00 !important;
}
`;
  const styleTag = document.createElement("style");
  styleTag.innerHTML = darkModeStyles;
  document.head.appendChild(styleTag);
  DAM.classList.add("hide")
  LIM.classList.remove("hide")
});

LIM.addEventListener("click", function () {
  document.body.classList.remove("dark-mode");
  document.body.classList.add("light-mode");
  const darkModeStyles = `
.light-mode {
  background-color: #ffffffff !important;
    transition-duration: 2s;
;
}

.light-mode * {
  color: #000000ff ;
}
  
.icon-light {
  color: yellow;
  font-size: 35px;
}

.text-title {
  color: yellow;
  font-size: 22px;
  margin-right: 50px;
  margin-top: -40px;
}

#Mopadraat{
color: white !important;
}

.light-mode .btn-light {
  background-color: #ffffffff !important;
  color: #006400 !important;
  border:none;
  font-weight: bold;
  border-radius: 6px;
  padding: 10px 25px;
}

.light-mode .btn-light:hover {
  background-color: rgb(227, 227, 227) !important;
  color: #000000ff !important;
}

.testimonial {
  background: rgba(0, 0, 0, 1) !important;
}

#up i{
  color: #ffffffff !important;
}

#Mopadraaty{
color: black !important;
}

.dropdown-toggle span {
  color: #ffffffff !important;
}

.dropdown:hover .dropdown-toggle {
  color: #FF8C00 !important;
}

.dropdown:hover .dropdown-toggle::before {
  width: 100%;
}

.dropdown:hover .dropdown-toggle span {
  transform: translateY(-50%) rotate(180deg);
}

/* ===== Dropdown items (Light Mode) ===== */
.light-mode .dropdown-menu a {
  color: #fff !important;
  background: transparent !important;
}

.light-mode .dropdown-menu a:hover {
  background: #fff !important;
  color: #000 !important;
}


.carousel-control-prev-icon,
.carousel-control-next-icon {
    color: rgba(255, 255, 255, 1) !important;
}


.light-mode .navbar {
  background-color: #ffffffff !important;
  color: #000000ff !important;
}
.light-mode .navbar a {
  color: #ffffffff !important;
}
.light-mode .navbar a:hover {
  color: #FF8C00 !important;
}
  .btn-light {
  color: #006400;
  font-weight: bold;
  border-radius: 6px;
  padding: 10px 25px;
}
`;
  const styleTag = document.createElement("style");
  styleTag.innerHTML = darkModeStyles;
  document.head.appendChild(styleTag);
  DAM.classList.remove("hide")
  LIM.classList.add("hide")
});


window.addEventListener("scroll", function () {
  if (window.scrollY >= 20) {
    up.style.display = "block";
  } else {
    up.style.display = "none";
  }
});

up.addEventListener("click", function () {
  window.scrollTo({
    left: 0,
    top: 0,
    behavior: 'smooth',
  });
});

const linkOne = document.getElementById("one");
linkOne.addEventListener("click", function (e) {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

const linkTwo = document.getElementById("two");
const targetPosition = 500;

linkTwo.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition) {
    window.scrollTo({
      top: targetPosition,
      behavior: "smooth"
    });
  }

});

const linkbt = document.getElementById("bt");
const targetPosition_bt = 500;

linkbt.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition_bt) {
    window.scrollTo({
      top: targetPosition_bt,
      behavior: "smooth"
    });
  }

});

const linkthree = document.getElementById("three");
const targetPosition_2 = 2350;

linkthree.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition_2) {
    window.scrollTo({
      top: targetPosition_2,
      behavior: "smooth"
    });
  }

});

const linkfour = document.getElementById("four");
const targetPosition_3 = 3000;

linkfour.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition_3) {
    window.scrollTo({
      top: targetPosition_3,
      behavior: "smooth"
    });
  }

});

const linkfive = document.getElementById("five");
const targetPosition_4 = 3630;

linkfive.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition_4) {
    window.scrollTo({
      top: targetPosition_4,
      behavior: "smooth"
    });
  }

});

const linksix = document.getElementById("six");
const targetPosition_5 = 4250;

linksix.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition_5) {
    window.scrollTo({
      top: targetPosition_5,
      behavior: "smooth"
    });
  }

});

const linkseven = document.getElementById("seven");
const targetPosition_6 = 4950;

linkseven.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition_6) {
    window.scrollTo({
      top: targetPosition_6,
      behavior: "smooth"
    });
  }

});

const linkeight = document.getElementById("eight");
const targetPosition_7 = 5300;

linkeight.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition_7) {
    window.scrollTo({
      top: targetPosition_7,
      behavior: "smooth"
    });
  }

});

const linknine = document.getElementById("nine");
const targetPosition_8 = 5750;

linknine.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition_8) {
    window.scrollTo({
      top: targetPosition_8,
      behavior: "smooth"
    });
  }

});

const linkten = document.getElementById("ten");
const targetPosition_9 = 6150;

linkten.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition_9) {
    window.scrollTo({
      top: targetPosition_9,
      behavior: "smooth"
    });
  }

});

const linktwelve = document.getElementById("twelve");
const targetPosition_10 = 10000;

linktwelve.addEventListener("click", function (e) {
  e.preventDefault();

  const currentPosition = window.scrollY;

  if (currentPosition !== targetPosition_10) {
    window.scrollTo({
      top: targetPosition_10,
      behavior: "smooth"
    });
  }

});

const linksame = document.getElementById("DM");

linksame.addEventListener("click", function (e) {
  e.preventDefault();
});

const linksame_2 = document.getElementById("LM");

linksame_2.addEventListener("click", function (e) {
  e.preventDefault();
});
