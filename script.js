// words in hero section
var words = [
    { text: "software", color: "rgb(82, 129, 240)"},
    { text: "hardware", color: "#ffb454" },
    { text:"physics", color: "aquamarine" },
    { text:"maths", color: "#ff7a90" },
    { text:"running", color:"rgb(82, 129, 240)" }
]
// words flipping in hero section
var wordSpan  = document.getElementById("word");
var wordNumber = 0;

setInterval(function () {
    // fade out
    wordSpan.style.opacity = 0;

    //after the fade, change word and color
    setTimeout(function () {
        wordNumber = wordNumber + 1;
        if (wordNumber == words.length){
            wordNumber = 0;
        }
        wordSpan.innerHTML = words[wordNumber].text;
        wordSpan.style.color = words[wordNumber].color;
        wordSpan.style.opacity = 1;
    }, 300);
}, 2400);

//number ticker
function startTick(el){
    var target = Number(el.getAttribute("data-to"));
    var current = 0;
    var timer = setInterval(function (){
        current  =current + (target - current)*0.88;
        el.innerHTML = Math.round(current);

        if (Math.abs(target - current) < 0.05){
            el.innerHTML = target;
            clearInterval(timer);
        }
    }, 30);
}

// photos/collage in about section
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

// project cards 
var decks = [
    {
        name: "Hardware", 
        color: "#ffb454",
        deckId: "i-hardware",
        direction: -1,
        projects: hardwareProjects
    },
    {
        name: "Software",
        color: "rgb(82, 129, 240)",
        deckId: "i-software",
        direction: 1,
        projects: softwareProjects
    }
];

// make one card and put it in the deck
function makeCard(deck, project) {
    var project = deck.projects[number];
    var card = document.createElement("div");
    card.className = "card";
    card.innerHTML = 
        '<div class="art" style="background: linear-gradient(135deg, hsl(' + project.hue + ', 65%, 38%), hsl(' + (project.hue + 50) + ', 65%, 22%))">' + deck.name + '</div>' +
        '<div class="meta"><b>' + project.title + '</b><span>' + project.skills + '</span></div>';

    // click to open github link
    card.oneclick = function (){
        if (deck.cards[deck.order[0]] == card){
            var link = project.link;
            if (link == ""){
                link  = githubLink;
            }
            window.open(link, "_blank");

        }
    };
        deck.deckEl.appendChild(card);
        deck.cards.push(card);
}
//puts cards in right place
function arrangeCards (){
    for (var pos = 0; pos < deck.order.length; pos++){
        var card = deck.cards[deck.order[pos]];

        var tilt = 0;
        if (pos > 0){
            tilt = pos*1.6;
            if(pos%2 == 0){
                tilt = -tilt;
            }
        }
        card.style.zIndex = deck.order.length - pos;
        card.style.transform = "translateX(" + (pos * 10 * deck.direction) + "px) rotate(" + tilt + "deg)";

        if (pos < 3){
            card.style.opacity = 1;
        } else {
            card.style.opacity = 0;
        }
    }
}

// write text next to card
function showin(deck){
    var number = deck.order[0];
    var project = deck.order[0];
    var link = project.link;
    if (link == ""){
        link  = githubLink;
    }
}