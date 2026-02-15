document.addEventListener("DOMContentLoaded", function () {


    let count = 0;
    const cartCounts = document.querySelectorAll(".cart-count");

    document.querySelectorAll(".add-button").forEach(button => {

        button.addEventListener("click", function () {

            count++;

            cartCounts.forEach(span => {
                span.textContent = count;

                span.classList.add("pop");

                setTimeout(() => {
                    span.classList.remove("pop");
                }, 200);
            });

            const originalText = button.textContent;

            button.textContent = "Added";
            button.disabled = true;

            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
            }, 1000);

        });

    });


    const darkToggle = document.getElementById("dark-toggle");

if (darkToggle) {

    // Load saved theme
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark");
        darkToggle.checked = true;
    }

    darkToggle.addEventListener("change", function () {

        if (this.checked) {
            document.body.classList.add("dark");
            localStorage.setItem("darkMode", "enabled");
        } else {
            document.body.classList.remove("dark");
            localStorage.setItem("darkMode", "disabled");
        }

    });
}
});
