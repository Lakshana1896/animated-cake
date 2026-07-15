const flame = document.getElementById("flame");
const button = document.getElementById("toggleBtn");

button.addEventListener("click", () => {

    if(flame.style.display === "none"){
        flame.style.display = "block";
        button.textContent = "Blow Candle";
    }else{
        flame.style.display = "none";
        button.textContent = "Light Candle";
    }

});