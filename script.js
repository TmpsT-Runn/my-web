// Change background color
document.addEventListener("DOMContentLoaded", () => {
    const colorBtn = document.getElementById("colorBtn");
    if (colorBtn) {
        colorBtn.addEventListener("click", () => {
            document.body.style.backgroundColor = "lightblue";
        });
    }

    // Reveal hidden info
    const revealBtn = document.getElementById("revealBtn");
    const moreInfo = document.getElementById("moreInfo");
    if (revealBtn && moreInfo) {
        revealBtn.addEventListener("click", () => {
            if (moreInfo.style.display === "none") {
                moreInfo.style.display = "block";
                revealBtn.textContent = "Hide info";
            } else {
                moreInfo.style.display = "none";
                revealBtn.textContent = "Click here to reveal more about me";
            }
        });
    }

    // Greet user
    const greetBtn = document.getElementById("greetBtn");
    if (greetBtn) {
        greetBtn.onclick = function () {
            const name = document.getElementById("name").value;
            document.getElementById("output").innerText = "Hello, " + name + "!";
        };
    }
});
