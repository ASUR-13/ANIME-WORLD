
document.addEventListener("DOMContentLoaded", () => {

    // Sidebar active menu
    const navLinks = document.querySelectorAll(".sidebar nav a");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.forEach(item => item.classList.remove("active"));
            link.classList.add("active");
        });
    });

    // Search interaction
    const searchBox = document.querySelector(".topbar input");

    if (searchBox) {
        searchBox.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                const query = searchBox.value.trim();

                if (query) {
                    alert("Search feature coming soon: " + query);
                }
            }
        });
    }

    console.log("ANIME WORLD is ready!");

});
