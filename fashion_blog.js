function likeFuntion(x) {
    x.style.fontWeight = "bold";
    x.innerHTML ="✓  Liked"

}

function myFunction(id) {
    var x = document.getElementById(id);
    if (x.style.display === "none" || x.style.display === "") {
        x.style.display = "block"; // เปิดแสดง container_show
    } else {
        x.style.display = "none"; // ซ่อน container_show
    }
}