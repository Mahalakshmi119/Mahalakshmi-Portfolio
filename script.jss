
// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to Mahalakshmi's Portfolio!");
});

// Project click message
const projectButton = document.querySelectorAll(".card a");

projectButton.forEach(function(button) {
    button.addEventListener("click", function() {
        console.log("Opening project...");
    });
});
