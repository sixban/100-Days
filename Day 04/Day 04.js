const locationBtn = document.getElementById("location");

locationBtn.addEventListener("click", () => {

    navigator.geolocation.getCurrentPosition(
        (position) => {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const mapURL =
                `https://www.google.com/maps?q=${latitude},${longitude}`;

            window.open(mapURL, "_blank");
        },

        () => {
            alert("Please allow location access.");
        }
    );

});