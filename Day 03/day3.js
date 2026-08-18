const rArrow = document.getElementById("rArrow");

rArrow.addEventListener("click", function() {
    alert("Welcome for more");

})

const rArrows = document.querySelectorAll(".rArrow");

rArrows.forEach(rArrow => {
    rArrow.addEventListener("click", function () {
        alert("Contact Us");
    });
});