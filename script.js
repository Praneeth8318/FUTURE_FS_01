document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mouseover", function() {
        this.style.transform = "scale(1.08)";
        this.style.transition = "0.3s ease";
    });

    card.addEventListener("mouseout", function() {
        this.style.transform = "scale(1)";
    });
});