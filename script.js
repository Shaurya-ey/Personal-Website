// words in hero section
var words = [
    { text: "software", color: "rgb(82, 129, 240)"},
    { text: "hardware", color: "#ffb454" },
    { text:"physics", color: "aquamarine" },
    { text:"maths", color: "#ff7a90" },
    { text:"running", color:"rgb(82, 129, 240)" }
]

var aboutPhotos = []

function random(min, max){
    return min + Math.random() * (max - min);
}
var clg = document.getElementById("clg");
var cols = 4;
var rows = 3;
var photoNumber = 0;

for (var r = 0; r < rows; r++) {
    for (var c = 0; c < cols; c++) {
        var cellW = 100 / cols;
        var cellH = 100 / rows;

        var w = cellW * random(1.5, 1.9);
        var h = cellH * random(1.4, 1.8);
        var centerX = cellW * (c + 0.5) + cellW * random(-0.2, 0.2);
        var centerY = cellH * (r + 0.5) + cellH * random(-0.2, 0.2);

        var angle = random(4, 16);
        if (Math.random() < 0.5) {
            angle = -angle;
        }

        var pic = document.createElement("div");
        pic.className = "about-pic pic";
        pic.innerHTML = "+ photo";
        pic.style.left = (centerX - w / 2) + "%";
        pic.style.top = (centerY - h / 2) + "%";
        pic.style.width = w + "%";
        pic.style.height = h + "%";
        pic.style.transform = "rotate(" + angle + "deg)";
        pic.style.zIndex = Math.floor(random(1, 5));
        pic.style.backgroundColor = "hsl(" + random(180, 300) + ", 40%, 25%)";

        if (aboutPhotos[photoNumber]) {
            setPic(pic, aboutPhotos[photoNumber]);
        }

        addPicker(pic);
        clg.appendChild(pic);
        photoNumber = photoNumber + 1;
    }
}
