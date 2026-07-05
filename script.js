const form = document.getElementById("newsletter-form");
const loadingMessage = document.getElementById("loading");

function sanitizeInput(text) {
    return text
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = sanitizeInput(
        document.getElementById("name").value.trim()
    );

    const email = sanitizeInput(
        document.getElementById("email").value.trim()
    );

    if (name === "" || email === "") {
        alert("Please fill in all required fields.");
        return;
    }

    loadingMessage.style.display = "block";

    setTimeout(() => {

        loadingMessage.style.display = "none";

        console.log(
            "[Analytics] User interacted with Static Landing Page"
        );

        alert(
            "Thank you for subscribing to our newsletter!"
        );

        form.reset();

    }, 1500);
});