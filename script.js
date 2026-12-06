// words in hero section
var words = [
    { text: "software", color: "rgb(82, 129, 240)"},
    { text: "hardware", color: "#ffb454" },
    { text:"physics", color: "aquamarine" },
    { text:"athleticism", color: "#ff7a90" },
]
var githubLink = "https://github.com/Shaurya-ey";

// photo for about section
var heroPhoto = "icons/h_p.jpeg"
var aboutPhotos = [
    "icons/s.jpeg",
    "icons/b.jpeg",
    "icons/n_c.jpeg",
    "icons/rn1.jpeg",
    "icons/cat.jpeg",
    "icons/n_id.jpeg",
    "icons/lib.jpeg",
    "icons/rn2.jpeg",
    "icons/n_me.jpeg",
    "icons/t.jpeg",
    "icons/sih.jpeg",
    "icons/c.jpeg",
];
var achievementPhotos = [
    "icons/gsa.jpg",
    "icons/gsa_icon.jpg",
    "icons/nasa_team.jpg",
    "icons/nasa_g.jpg",
    "icons/sih_team.jpg",
    "icons/sih.jpeg",
    
];

var hardwareProjects = [
    { title: "SANJAYA-LINK:", desc: "A custom-built 1W LoRa telemetry system, engineered from the ground up around the RP2040 and SX1262. Designed as a customizable wireless platform for UAV and RC applications, with custom PCB, firmware, and hardware integration.", skills:"RF Engineering · PCB Design", link:"https://github.com/Shaurya-ey/SANJAYA-LINK", photo:"project/cad.PNG" },
    { title: "MacroPad", desc: "A custom 3×4 programmable input device built around the XIAO RP2040, featuring mechanical switches, a rotary encoder, and three dedicated workflow modes. Designed from schematic to PCB, firmware, and enclosure.", skills:"	Embedded Systems · PCB Design", link:"https://github.com/Shaurya-ey/Macro_Pad_New", photo:"project/Macropad Assembly - 1.PNG" },
    { title: "Smart-WebCam", desc: "A custom Raspberry Pi-powered webcam built instead of buying one. Integrates camera capture, I²S audio input, and Wi-Fi connectivity into a compact desktop system, bringing hardware and software together in one build.", skills:"Hardware Integration", link:"https://github.com/Shaurya-ey/Smart-WebCam", photo:"project/Full case asse..PNG" },
]

var softwareProjects = [
    { title: "Flight Analyst", desc: "Turns rocket and drone flight logs into actionable telemetry insights, with performance metrics and flight summaries directly inside VS Code.", skills:"TypeScript · Data Analysis", link:"https://github.com/Shaurya-ey/Flight-Analyst", photo:"project/flight.png"},
    { title: "MedTwin AI", desc: "An AI-powered healthcare platform that goes beyond medication reminders, using digital twin simulations to anticipate missed doses, refill gaps, and care needs.", skills:"Full-Stack Development · AI Integration", link:"https://github.com/Shaurya-ey/Medtwin_AI", photo:"project/medtwin.png" },
    { title: "Pixel-Run", desc: "Game Development · Interactive Systems", skills:"GDScript", link:"https://github.com/Shaurya-ey/Pixel-Run", photo:"project/pixel-run.png" },
]

// github logo
var githubIcon = '<img src="https://api.iconify.design/fa6-brands/github.svg?color=white" alt="Github">';

// preview picture

//photo inside the box
function setPic(box, url){
    box.innerHTML = "";
    box.style.backgroundImage = "url('" + url + "')";
}
if(heroPhoto != ""){
        setPic(document.getElementById("my-pic"), heroPhoto);
    }
    var achPics = document.getElementsByClassName("photo");
    for(var p=0; p<achPics.length; p++){
        if(achievementPhotos[p]){
            setPic(achPics[p], achievementPhotos[p]);
        }
    }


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
        current  =current + (target - current)*0.08;
        el.innerHTML = Math.round(current);

        if (Math.abs(target - current) < 0.05){
            el.innerHTML = target;
            clearInterval(timer);
        }
    }, 30);
}

// photos/collage in about section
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

        clg.appendChild(pic);
        photoNumber = photoNumber + 1;
    }
}

// project cards 
var decks = [
    {
        name: "Hardware", 
        color: "#ffb454",
        deckId: "d-hardware",
        infoId: "i-hardware",
        direction: -1,
        projects: hardwareProjects
    },
    {
        name: "Software",
        color: "rgb(82, 129, 240)",
        deckId: "d-software",
        infoId: "i-software",
        direction: 1,
        projects: softwareProjects
    }
];

// make one card and put it in the deck
function makeCard(deck, number) {
    var project = deck.projects[number];
    var card = document.createElement("div");
    card.className = "card";

    var artContent = project.photo
        ? '<img src="' + project.photo + '" alt="' + project.title + '" style=width:100%;height:100%;object-fit:cover;display:block;">'
        : deck.name;
    
    card.innerHTML = 
        '<div class="art">' + artContent + '</div>' + 
        '<div class="meta"><b>' + project.title + '</b><span>' + project.skills + '</span></div>';

    // click to open github link
    card.onclick = function (){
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
function arrangeCards (deck){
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
function showInfo(deck){
    var number = deck.order[0];
    var project = deck.projects[number];
    var link = project.link;
    if (link == ""){
        link  = githubLink;
    }

    deck.infoEl.innerHTML = 
        '<small style="color:' + deck.color + '">' + deck.name + ' . ' + (number + 1) + '/' +deck.projects.length + '</small>' +
        '<h3>' + project.title + '</h3>' +
        '<p>' + project.desc + '</p>' +
        '<span style="color:' + deck.color + '">' + project.skills + '</span>' +
        '<div class="buttons">' +
            '<a href="' + link + '" target="_blank" class="button">' + githubIcon + '</a>' +
            '<button>next card</button>' +
        '</div>';
    // the next card button
    deck.infoEl.getElementsByTagName("button")[0].onclick = function () {
        nextCard(deck);
    };
}

// back at the deck
function nextCard(deck) {
    if (deck.busy == true) {
        return;
    }
    deck.busy = true;
    var frontCard = deck.cards[deck.order[0]];

    //moving card front
    frontCard.style.transform = "translate(" + (130 * deck.direction) + "%, -20px) rotate(" + (18 * deck.direction) + "deg)";
    frontCard.style.opacity = 0;
    deck.infoEl.style.opacity = 0;

    //after animation, change order
    setTimeout(function () {
        var first = deck.order.shift();
        deck.order.push(first);

        //move card back to animation
        frontCard.style.transition = "none";
        arrangeCards(deck);
        frontCard.offsetWidth;
        frontCard.style.transition = "";

        showInfo(deck);
        deck.infoEl.style.opacity = 1;
        deck.busy = false;

    }, 600);
}

// set both deck
for (var d = 0; d < decks.length; d++){
    var deck = decks[d];
    deck.deckEl = document.getElementById(deck.deckId);
    deck.infoEl = document.getElementById(deck.infoId);
    deck.cards = [];
    deck.order = [];
    deck.paused = false;
    deck.busy = false;

    for (var n = 0; n < deck.projects.length; n++){
        makeCard(deck, n);
        deck.order.push(n);
    }
    arrangeCards(deck);
    showInfo(deck);
}

//pused when hovered
function addPause(deck){
    deck.deckEl.onmouseenter = function() { deck.paused = true; };
    deck.deckEl.onmouseleave = function() { deck.paused = false; };
    deck.deckEl.onmouseenter = function() { deck.paused = true; };
    deck.deckEl.onmouseleave = function() { deck.paused = false; };
}
addPause(decks[0]);
addPause(decks[1]);

// swipe auto
setInterval(function (){
    if (decks[0].paused == false){
        nextCard(decks[0]);
    }
}, 3600);

//timelag?

setTimeout(function () {
    setInterval(function(){
        if (decks[1].paused == false){
            nextCard(decks[1]);
        }
    }, 3600);
}, 1800);

// scrolling action
function checkScroll(){
    var middle = window.innerHeight / 2;

    // find which section is in the middle of the screen
    var sections = document.getElementsByTagName("section");
    var current = "home";
    for (var i = 0; i < sections.length; i++){
        var box = sections[i].getBoundingClientRect();
        if (box.top < middle && box.bottom > middle){
            current = sections[i].id;
        }
    }

    var achs = document.getElementsByClassName("ach");
    for(var k=0; k<achs.length; k++){
        if(achs[k].getBoundingClientRect().top<window.innerHeight-80){
            achs[k].classList.add("show");
        }
    }

    // highlight link on navbar
    var links = document.getElementById("nav").getElementsByTagName("a");
    for (var j=0; j<links.length; j++){
        if (links[j].getAttribute("href") == "#" + current){
            links[j].className = "active";
        } else{
            links[j].className = "";
        }
    }

    // start the number tickers
    var tickers = document.getElementsByClassName("tick");
    for (var t=0; t<tickers.length;t++){
        if (tickers[t].getAttribute("data-started") != "yes"){
            if (tickers[t].getBoundingClientRect().top < window.innerHeight){
                tickers[t].setAttribute("data-started", "yes");
                startTick(tickers[t]);
            }
        }
    }
}
window.onscroll = checkScroll;
checkScroll();