

const hearts = document.querySelectorAll(".heart");

hearts.forEach(function(heart, index) {

    // Check saved state
    if (localStorage.getItem("heart" + index) === "true") {
        heart.classList.add("liked");
    }

    // Click event
    heart.addEventListener("click", function() {

        heart.classList.toggle("liked");

        // Save individual state
        localStorage.setItem(
            "heart" + index,
            heart.classList.contains("liked")
        );

    });

});