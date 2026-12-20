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

        icon: "🌻",

        title: "Tu sonrisa",

        text:
            "Hay algo en tu sonrisa que no sé explicar. Simplemente me gusta. Y probablemente tú ni siquiera te das cuenta del efecto que tiene."

    },


    2: {

        icon: "🌼",

        title: "Tu forma de ser",

        text:
            "Me gusta esa forma tuya de ser, esas pequeñas cosas que te hacen diferente y que hacen que seas simplemente tú."

    },


    3: {

        icon: "💛",

        title: "Cómo me haces sentir",

        text:
            "Contigo hay momentos en los que simplemente me siento bien. Y creo que eso dice muchísimo más de lo que podría explicar con palabras."

    },


    4: {

        icon: "✨",

        title: "Tus pequeños detalles",

        text:
            "Hay cosas que quizás tú haces sin darle importancia, pero que yo sí noto. Y justamente esas pequeñas cosas son las que terminan gustándome todavía más de ti."

    }

};



function openReason(number) {

    const reason =
        reasons[number];


    document.getElementById(
        "reasonModalIcon"
    ).innerText =
        reason.icon;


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



function createHeartExplosion() {

    const symbols = [
        "💛",
        "🌻",
        "🌼",
        "✨"
    ];


    for (
        let i = 0;
        i < 35;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );


        heart.className =
            "flying-heart";


        heart.innerHTML =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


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

    const petal =
        document.createElement(
            "div"
        );


    petal.className =
        "petal";


    const flowers = [
        "🌻",
        "🌼",
        "💛"
    ];


    petal.innerText =
        flowers[
            Math.floor(
                Math.random() *
                flowers.length
            )
        ];


    petal.style.left =
        Math.random() *
        100 +
        "vw";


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

    const symbols = [
        "💛",
        "🌻",
        "✨"
    ];


    for (
        let i = 0;
        i < 8;
        i++
    ) {

        const element =
            document.createElement(
                "div"
            );


        element.className =
            "flying-heart";


        element.innerText =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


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