// ===============Nav=================
const menuButton = document.querySelector("header div button:first-of-type");
const closeNavButton = document.querySelector("header nav > button");
const navBar = document.querySelector("header nav");

function showMenu() {
    navBar.classList.add("navIsOpen");
}

function closeMenu() {
    navBar.classList.remove("navIsOpen");
}

// elementVariable.addEventListener("eventName", functionName);
menuButton.addEventListener("click", showMenu); // add an event listener to the button
closeNavButton.addEventListener("click", closeMenu); // add an event listener to the button


// ==============home page filters==================
// Select relevent html elements
const filterButtons = document.querySelectorAll("#filter-buttons button");
const filterableCards = document.querySelectorAll("#filterable-cards .card");

// to filtr cards based on filter butons
const filterCards = (e) => {
    document.querySelector("#filter-buttons .active").classList.remove("active");
    e.target.classList.add("active");

    filterableCards.forEach(card => {
        // show the card if it matches the clicked filter or show all cards if "all" filter is clicked
        if(card.dataset.name === e.target.dataset.filter || e.target.dataset.filter === "all") {
            return card.classList.replace("hide", "show");
        }
        card.classList.add("hide");
    });
}

filterButtons.forEach(button => button.addEventListener("click", filterCards));



// =============theme===================
const modeButton = document.querySelector("#mode");
const body = document.querySelector(".body");
const modeIcon = document.querySelector("#mode img");
function changeMode() {
  body.classList.toggle("darkMode");}
modeButton.addEventListener("click", changeMode);


// ===============scroll down button=================
// when the user clicks on the button, scroll to the top of the document
// get the button:
let mybutton = document.getElementById("myBtn");

// when the user scrols down 20px from the top of the documant,show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the buton,scroll to the top of the documant
function topFunction() {
  document.documentElement.scrollTop = 0;
}
//date filter
const filterdateButton = document.querySelector(".datefilter");




// =================filters=========================
//global selectors (Targeting all card containers once)
const filterableCardsContainers = document.querySelectorAll("#filterEvent > .col-auto");

// filter Buttons Selectors
const sectionFilterButtons = document.querySelectorAll("#filterSection button");
const dateFilterButtons = document.querySelectorAll("#filterDate button");
const locationFilterButtons = document.querySelectorAll("#filterLocation button");


// filter functions
const applyFilter = (filterType, selectedValue) => {
  //go over each cards
    filterableCardsContainers.forEach(cardContainer => {
        const card = cardContainer.querySelector(".card");
        if (!card) return;

        //get the card's data attribute that matches the filterType
        const cardValue = card.dataset[filterType];

        //chek if the filter should pass
        const isMatch = (selectedValue === "all" || cardValue === selectedValue);

        // apply visibility
        if (isMatch) {
            cardContainer.style.display = 'flex';
        } else {
            cardContainer.style.display = 'none';
        }
    });
}


//event handlers

const filterBySection = (e) => {
    const selectedFilter = e.target.dataset.filter;
    //pass 'section' and the filter value
    applyFilter('section', selectedFilter);
}

const filterByDate = (e) => {
    //we use data-filter="october"
    const selectedFilter = e.target.dataset.filter || e.target.textContent.toLowerCase();
    //pass 'date' and the filter value
    applyFilter('date', selectedFilter);
}

const filterByLocation = (e) => {
    //we get the data-filter value. If not available, we set defult to button text.
    const selectedFilter = e.target.dataset.filter || e.target.textContent.toLowerCase();
    //pass 'location' and the filter value
    applyFilter('location', selectedFilter);
}


// attash event listenrs

//section filter listenrs
sectionFilterButtons.forEach(button => {
    button.addEventListener("click", filterBySection);
});

// date filter listenrs
dateFilterButtons.forEach(button => {
    button.addEventListener("click", filterByDate);
});

// location filter listenrs
locationFilterButtons.forEach(button => {
    button.addEventListener("click", filterByLocation);
});


// ===============language=================
const currentLangElement = document.getElementById('currentLang');
const elements = document.querySelectorAll('[data-en]');
const flagEn = document.getElementById('flag-en');
const flagAr = document.getElementById('flag-ar');

// function to updat (en and ar)
function setLanguage(langCode) {
  const isArabic = langCode === 'ar';

  //   text content
  elements.forEach(el => {
    el.textContent = isArabic ? el.dataset.ar : el.dataset.en;
  });

  //text direction
  document.body.dir = isArabic ? 'rtl' : 'ltr';
  currentLangElement.textContent = isArabic ? 'Arabic' : 'English';
}

//  default language (English)
setLanguage('en');
