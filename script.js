let currentPage = 1;

const totalPages = 6;

let musicStarted = false;



const music =
    document.getElementById("music");


function startMusic() {

    if (musicStarted) {
        return;
    }


    music.volume = 0.45;


    music.play()

        .then(() => {

            musicStarted = true;

            console.log(
                "La música comenzó."
            );

        })

        .catch(() => {

            console.log(
                "El navegador bloqueó el autoplay."
            );

        });

}



window.addEventListener(
    "load",
    () => {

        startMusic();

    }
);



document.addEventListener(
    "click",
    () => {

        if (!musicStarted) {

            startMusic();

        }

    }
);


music.addEventListener(
    "ended",
    () => {

        music.currentTime = 0;

        music.play();

    }
);



function nextPage() {

    if (
        currentPage >= totalPages
    ) {

        return;

    }


    const oldPage =
        document.getElementById(
            `page${currentPage}`
        );


    const newPage =
        document.getElementById(
            `page${currentPage + 1}`
        );


    oldPage.classList.remove(
        "active"
    );


    setTimeout(() => {

        currentPage++;

        newPage.classList.add(
            "active"
        );

        createPetals();

    }, 300);


    createTransitionHearts();

}



const reasons = {

    1: {

        icon: "lily-mixed",

        title: "O seu sorriso",

        text:
            "Eu amo fazer de tudo para ver o seu sorriso; ele me faz sentir o homem mais feliz do mundo"

    },


    2: {

        icon: "lily-white",

        title: "Os seus olhos",

        text:
            "Seus olhos são o reflexo da sua alma — e, quando estão sob a luz do sol, mostram o quão linda ela é."

    },


    3: {

        icon: "heart",

        title: "Como você me faz sentir",

        text:
            "Você me acalma e me faz alguém melhor só por estar na minha vida. Sou muito grato a você, meu amor."

    },


    4: {

        icon: "sparkles",

        title: " Seus pequenos detalhes",

        text:
            "Eu presto atenção em cada detalhe seu, e se tivesse que escolher o mais bonito, com certeza seria o jeito lindo como você sorri com os olhos"

    }

};



function openReason(number) {

    const reason =
        reasons[number];


    document.getElementById("reasonModalIcon").className =
        `modal-icon icon ${reason.icon}`;


    document.getElementById(
        "reasonModalTitle"
    ).innerText =
        reason.title;


    document.getElementById(
        "reasonModalText"
    ).innerText =
        reason.text;


    document.getElementById(
        "reasonModal"
    ).classList.add(
        "active"
    );

}



function closeReason() {

    document.getElementById(
        "reasonModal"
    ).classList.remove(
        "active"
    );

}


document.getElementById(
    "reasonModal"
).addEventListener(
    "click",
    function(event) {

        if (
            event.target === this
        ) {

            closeReason();

        }

    }
);



function openSurprise() {

    createHeartExplosion();


    setTimeout(() => {

        nextPage();

    }, 900);

}



const fallingSymbols = ["lily-mixed", "lily-pink", "lily-white", "heart"];
const transitionSymbols = [...fallingSymbols, "heart", "sparkles"];

function createDecoration(animation, symbols) {
    const element = document.createElement("span");
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    element.className = `icon ${animation} ${symbol}`;
    element.setAttribute("aria-hidden", "true");
    return element;
}


function createHeartExplosion() {


    for (
        let i = 0;
        i < 35;
        i++
    ) {

        const heart = createDecoration("flying-heart", transitionSymbols);


        heart.style.left =
            "50%";


        heart.style.top =
            "50%";


        document.body.appendChild(
            heart
        );


        const x =
            (Math.random() - .5) *
            700;


        const y =
            (Math.random() - .5) *
            700;


        const rotation =
            Math.random() *
            360;


        heart.animate(

            [

                {

                    transform:
                        "translate(-50%, -50%) scale(0)",

                    opacity: 1

                },

                {

                    transform:
                        `translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        rotate(${rotation}deg)
                        scale(1.4)`,

                    opacity: 0

                }

            ],

            {

                duration:
                    1400 +
                    Math.random() * 500,

                easing:
                    "cubic-bezier(.2,.8,.2,1)"

            }

        );


        setTimeout(() => {

            heart.remove();

        }, 2000);

    }

}


function createPetals() {

    for (
        let i = 0;
        i < 5;
        i++
    ) {

        setTimeout(() => {

            createSinglePetal();

        }, i * 300);

    }

}


function createSinglePetal() {

    const petal = createDecoration("petal", fallingSymbols);


    // Más lirios en los laterales para dejar libre el centro de la carta.
    const side = Math.random() < 0.5 ? "left" : "right";
    petal.style[side] = (Math.random() ** 2 * 50) + "%";


    petal.style.fontSize =
        12 +
        Math.random() * 15 +
        "px";


    const duration =
        5 +
        Math.random() * 6;


    petal.style.animationDuration =
        duration + "s";


    document.getElementById(
        "petals"
    ).appendChild(
        petal
    );


    setTimeout(() => {

        petal.remove();

    }, duration * 1000);

}



setInterval(() => {

    if (
        document.visibilityState ===
        "visible"
    ) {

        createSinglePetal();

    }

}, 1200);


function createTransitionHearts() {


    for (
        let i = 0;
        i < 8;
        i++
    ) {

        const element = createDecoration("flying-heart", transitionSymbols);


        element.style.left =
            Math.random() *
            100 +
            "vw";


        element.style.top =
            "100vh";


        document.body.appendChild(
            element
        );


        element.animate(

            [

                {

                    transform:
                        "translateY(0)",

                    opacity: 0

                },

                {

                    transform:
                        "translateY(-110vh)",

                    opacity: 1

                },

                {

                    transform:
                        "translateY(-120vh)",

                    opacity: 0

                }

            ],

            {

                duration: 1600,

                easing: "ease-out"

            }

        );


        setTimeout(() => {

            element.remove();

        }, 1700);

    }

}


createPetals();


function goHome() {

    const current =
        document.getElementById(
            `page${currentPage}`
        );

    const home =
        document.getElementById(
            "page1"
        );


    if (current === home) {
        return;
    }


    current.classList.remove(
        "active"
    );


    setTimeout(() => {

        currentPage = 1;

        home.classList.add(
            "active"
        );

        createPetals();

    }, 300);


    createTransitionHearts();

}
