let imgBox = document.getElementById("imgBox");
let qrImage = document.getElementById("qrImage");
let qrText = document.getElementById("qrText");

function generateQR() {
    if(qrText.value.length > 0){
        qrImage.src =
    "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" +
    qrText.value;
  imgBox.classList.add("show-img");
  imgBox.style.display = "flex";
  qrImage.style.animation = "none";
        void qrImage.offsetWidth; // trigger reflow to reset animation
        qrImage.style.animation = "fadeIn 0.5s ease forwards";

    }else {
        qrImage.src = "";
        imgBox.style.display = "none";
        alert("Please enter some text or a URL.");
    }
  
}

qrText.addEventListener("input", () => {
    if (!qrText.value.trim()) {
        qrImage.src = "";
        imgBox.style.display = "none";
    }
});

window.addEventListener("load", () => {
    qrText.value = "";
    qrImage.src = "";
    imgBox.style.display = "none";
});
