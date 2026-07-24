function hoverImg(element) {
    document.getElementById("animal").style.backgroundImage = "url('" + element.src + "')";
    document.getElementById("animal").style.backgroundPosition = "center";
    document.getElementById("text").innerHTML = element.alt;
    document.getElementById("text").style.textAlign = "center";  
}

function outImg() {
    document.getElementById("text").innerHTML = "Di chuột vào hình ảnh phía dưới để hiển thị thông tin";
    document.getElementById("animal").style.backgroundImage = ""; 
}

function setImg() {
     let myImages = document.querySelectorAll(".animals img")

    console.log(myImages.length);
    for (let i = 0; i < myImages.length; i++) {
        myImages[i].setAttribute("tabindex", "0");
    }
}