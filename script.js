const loadingScreen =
    document.getElementById(
        "loadingScreen"
    );

const blocksContainer =
    document.getElementById(
        "blocks"
    );

const loadingBar =
    document.getElementById(
        "loadingBar"
    );

const percentage =
    document.getElementById(
        "percentage"
    );

const randomTextLayer =
    document.getElementById(
        "randomTextLayer"
    );

const loadingDots =
    document.getElementById(
        "loadingDots"
    );

const exitIris =
    document.getElementById(
        "exitIris"
    );



const randomStrings = [

    "HD",
    "@5645R",
    "Br",
    "Onya",
    "314159",
    "120407",
    "sdfsdgdhdf",
    "325325*ksdtg.",
    "0101",
    "0110",
    "101101",
    "ERR",
    "KDC",
    "W0I?MZ",
    "27%",
    "62%",
    "92%",
    "001",
    "110",
    "x204",
    "A7F",
    "H4",
    "T1!2?",
    "7B9",
    "OK",
    "0x45",
    "5632",
    "QW7",
    "##204",
    "12:45",
    "98%",
    "0001"

];

const positions = [

    [8, 34],
    [27, 17],
    [48, 21],
    [83, 23],
    [76, 65],
    [8, 87],
    [34, 82],
    [75, 88],
    [15, 52],
    [86, 51],
    [42, 72],
    [63, 29]

];

let positionIndex = 0;

function createBlocks() {

    const blockWidth =
        window.innerWidth <= 800
            ? 40
            : 66;

    const gap =
        window.innerWidth <= 800
            ? 12
            : 17;

    const innerWidth =
        loadingBar.clientWidth - 18;

    const blockCount =
        Math.floor(
            (
                innerWidth + gap
            )
            /
            (
                blockWidth + gap
            )
        );

    blocksContainer.innerHTML = "";

    for (
        let i = 0;
        i < blockCount;
        i++
    ) {
        const block =
            document.createElement(
                "div"
            );

        block.className =
            "block";

        blocksContainer.appendChild(
            block
        );

    }

}

createBlocks();

window.addEventListener(
    "resize",
    createBlocks
);

function spawnRandomText() {

    const element =
        document.createElement(
            "div"
        );

    element.className =
        "random-text";

    element.textContent =
        randomStrings[
            Math.floor(
                Math.random()
                *
                randomStrings.length
            )
        ];

    const [
        x,
        y
    ] =
        positions[
            positionIndex
        ];

    positionIndex =
        (
            positionIndex + 1
        )
        %
        positions.length;

    element.style.left =
        `${x}%`;


    element.style.top =
        `${y}%`;

    element.style.setProperty(

        "--rotation",

        `${(
            Math.random() - 0.5
        ) * 7}deg`

    );

    element.style.setProperty(

        "--moveX",

        `${(
            Math.random() - 0.5
        ) * 30}px`

    );

    element.style.setProperty(

        "--moveY",

        `${-10 -
            Math.random() * 25}px`

    );

    randomTextLayer.appendChild(
        element
    );

    setTimeout(

        () => {

            element.remove();

        },

        1700

    );

}

let progress = 0;

let lastTime = null;

const loadingDuration =
    2000;

const randomTextTimer =
    setInterval(

        spawnRandomText,

        180

    );

function animateLoading(
    currentTime
) {

    if (
        lastTime === null
    ) {

        lastTime =
            currentTime;


        requestAnimationFrame(
            animateLoading
        );


        return;

    }

    const delta =
        currentTime -
        lastTime;


    lastTime =
        currentTime;


    progress +=

        (
            delta /
            loadingDuration
        )
        *
        100;

    progress =
        Math.max(

            0,

            Math.min(
                progress,
                100
            )

        );

    const allBlocks =
        [
            ...
            document.querySelectorAll(
                ".block"
            )
        ];

    const activeCount =
        Math.floor(

            (
                progress /
                100
            )
            *
            allBlocks.length

        );

    allBlocks.forEach(

        (
            block,
            index
        ) => {


            if (
                index <
                activeCount
            ) {

                block.classList.add(
                    "active"
                );

            }

            else {

                block.classList.remove(
                    "active"
                );

            }

        }

    );
    percentage.textContent =
        `${Math.floor(
            progress
        )}%`;

    const dotNumber =
        Math.floor(
            progress / 8
        )
        %
        4;


    loadingDots.textContent =
        ".".repeat(
            dotNumber
        );

    if (
        progress <
        100
    ) {

        requestAnimationFrame(
            animateLoading
        );

    }

    else {

        allBlocks.forEach(

            block => {

                block.classList.add(
                    "active"
                );

            }

        );

        percentage.textContent =
            "100%";


        loadingDots.textContent =
            "...";


        clearInterval(
            randomTextTimer
        );

        setTimeout(

            finishLoading,

            350

        );

    }

}
function finishLoading() {

    const portfolioPage =
        document.getElementById(
            "portfolioPage"
        );

    loadingScreen.classList.add(
        "content-fading"
    );

    setTimeout(
        () => {

            exitIris.classList.add(
                "iris-exit"
            );

            portfolioPage.classList.add(
                "page-visible"
            );

        },

        280
    );

    setTimeout(
        () => {

            loadingScreen.classList.add(
                "loading-finished"
            );

            loadingScreen.style.display =
                "none";

        },

        280 + 1050
    );

}
spawnRandomText();

setTimeout(
    spawnRandomText,
    180
);

setTimeout(
    spawnRandomText,
    360
);

setTimeout(
    spawnRandomText,
    540
);

requestAnimationFrame(
    animateLoading
);

const menuButton =
    document.getElementById("menuButton");

const portfolioNav =
    document.getElementById("portfolioNav");


menuButton.addEventListener(
    "click",
    () => {

        menuButton.classList.toggle(
            "active"
        );

        portfolioNav.classList.toggle(
            "active"
        );

    }
);

document.querySelectorAll(
    ".portfolio-bar-item"
).forEach((item) => {

    item.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

        }
    );

});


const worksData = [
    {
        number: "01",
        title: "My Mistress' Eyes",
        category: "Interactive",
        image: "Assets/Work1.png",
        available: true,
        description:
            "A love inspired by Shakespeare's Sonnet 130, the honesty of love being greater than the idealized beauty of love. Poetry can be imagined in words, but in this project, a love inspired by Sonnet 130 is imagined in space. " +
            "The Sonnet 130 inspired website project explores the interaction of poetry in space, through a sequence of landscapes developed to echo the imagery and feeling of the Sonnet. This website project was developed using HTML, CSS, JavaScript and the animation library GSAP. The project explores how interaction can be used to give classic poetry a new digital form.",
        links: [
            {
                url: "https://tvanty124.github.io/My-mistress-eyes-are-nothing-like-the-sun/",
                label: "My mistress' eyes are nothing like the sun",
            },
        ],
    },
    {
        number: "02",
        title: "Vietnamese Dragon",
        category: "DMS1",
        image: "Assets/Work2.png",
        available: true,
        description:
            "My research about Vietnamese food revealed that different areas of Vietnam maintain their own traditional dishes. I decided to use that diversity as the main theme of my project. The Vietnamese dragon represents as Vietnamese because the S shape. " +
            "I lead the project that looks at the geography of Northern Vietnam, Central Vietnam and Southern Vietnam. The project shows how geography shapes each identity. The project turns climate, local resources and flavor into elements, like color, texture and shape, and builds a story that shows how a place influences cuisine.",
        links: [
            {
                url: "https://youtube.com/shorts/188aZDvU1Co",
                label: "Vietnamese Dragon",
            },
        ],
    },
    {
        number: "03",
        title: "Vietnamese Gods",
        category: "DMS2",
        image: "Assets/Work3.png",
        available: true,
        description:
            "This project reinterprets Vietnamese mythology through a cohesive system of twelve vector icons representing deities associated with the cosmos, natural forces, and human life. Rooted in wet-rice agricultural culture where animistic and polytheistic beliefs shape the understanding of the world. The project translates complex spiritual systems into a structured visual language. " +
            "The icons are organized into three conceptual realms: Cosmos, Nature, and Human, reflecting an interdependent worldview between heaven, environment, and society in Vietnamese folk belief.",
    },
    {
        number: "04",
        title: "How to Matcha",
        category: "DMS2",
        image: "Assets/Work4.png",
        available: true,
        description:
            "This project develops an interactive infographic as a simulated matcha barista workshop, where users follow an 8-step process to create a matcha latte. Each step is structured as a task-based interaction — selecting ingredients, preparing components, and assembling the drink — guided by an illustrated barista. " +
            "The design focuses on delivering instructional content through interaction, ensuring each action directly supports understanding of the process. Ingredient choices allow users to customize their drink while learning how each component affects the final result.",
        links: [
            {
                url: "https://www.figma.com/proto/3yB1K3NGa7fzJOa4C3nURH/Main-Project?node-id=1541-1488&viewport=838%2C186%2C0.05&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1477%3A1330&page-id=1%3A2",
                label: "Play",
            },
            {
                url: "https://youtu.be/_-kO2L2hXl0",
                label: "Video",
            },
        ],
    },
    {
        number: "05",
        title: "We the people",
        category: "DMS2",
        image: "Assets/Work5.png",
        available: true,
        description:
            "WE THE PEOPLE is an interactive fundraising event website that raises awareness of the humanitarian impact of war in Palestine through visual storytelling, immersive interaction, and collective participation. " +
            "The experience combines documentary photography, exhibition-based navigation, fundraising activities, live performances, and interactive spaces such as galleries and message walls to guide users through narratives of displacement, survival, grief, and resilience.",
        links: [
            {
                url: "https://www.figma.com/proto/nMvezFoxrPK5asKQKSPYst/Main-Project?page-id=4374%3A6030&node-id=4374-6069&viewport=-890%2C-657%2C0.38&scaling=scale-down&content-scaling=fixed",
                label: "We the people",
            },
        ],
    },
    {
        number: "06",
        title: "Pixiel",
        category: "Sound",
        image: "Assets/Work6.png",
        available: true,
        description:
            "An old idea in Sound Design class about Pixiels - a tiny mythical creature, who sneaks into a family's house. After being spotted by the family's playful dog, the Pixie must run through the house to escape.",
    },
    {
        number: "07",
        title: "Original Character",
        category: "Personal",
        image: "Assets/Work7.png",
        available: true,
        description: "My own original character sketch.",
    },
    {
        number: "08",
        title: "Anatomy",
        category: "Personal",
        image: "Assets/Work8.png",
        available: true,
        description: "Practice anatomy sketch.",
    },
    {
        number: "09",
        title: "Sky Pillar God",
        category: "DMS2",
        image: "Assets/Work.png",
        available: true,
        description:
            "Thần Trụ Trời / Sky Pillar God is a primordial deity who separates heaven and earth, transforming chaos into an ordered cosmos. The myth describes him building a massive pillar to lift the sky, with its remnants forming mountains and landscapes (Nguyễn 2018). " +
            "This reflects an early cosmological worldview where natural formations are understood as sacred traces of creation. It also emphasizes physical labor rather than magic, suggesting a cultural value placed on strength and transformation. The narrative reinforces how the environment is perceived as both natural and divine in origin.",
        links: [
            {
                url: "https://youtube.com/shorts/0-0rOsY2Kvg",
                label: "Sky Pillar God",
            },
        ],
    },
    {
        number: "10",
        title: "A Day",
        category: "Digital Video",
        image: "Assets/Video.png",
        available: true,
        description:
            "A video about an ordinary day when you constantly struggle and feel lost and isolated in the middle of a bustling city.",
        links: [
            {
                url: "https://youtu.be/ra7ygbWWaQI",
                label: "A Day",
            },
        ],
    },
];

const worksFolders = {

    art: [
        {
            number: "01",
            title: "Vietnamese Dragon",
            category: "DMS1",
            image: "Assets/Work2.png",
            available: true,
            description:
                "My research about Vietnamese food revealed that different areas of Vietnam maintain their own traditional dishes. I decided to use that diversity as the main theme of my project. The Vietnamese dragon represents as Vietnamese because the S shape. " +
                "I lead the project that looks at the geography of Northern Vietnam, Central Vietnam and Southern Vietnam. The project shows how geography shapes each identity. The project turns climate, local resources and flavor into elements, like color, texture and shape, and builds a story that shows how a place influences cuisine.",
            links: [
                {
                    url: "https://youtube.com/shorts/188aZDvU1Co",
                    label: "Vietnamese Dragon",
                },
            ],
        },
        {
            number: "02",
            title: "Vietnamese Gods",
            category: "DMS2",
            image: "Assets/Work3.png",
            available: true,
            description:
                "This project reinterprets Vietnamese mythology through a cohesive system of twelve vector icons representing deities associated with the cosmos, natural forces, and human life. Rooted in wet-rice agricultural culture where animistic and polytheistic beliefs shape the understanding of the world. The project translates complex spiritual systems into a structured visual language. " +
                "The icons are organized into three conceptual realms: Cosmos, Nature, and Human, reflecting an interdependent worldview between heaven, environment, and society in Vietnamese folk belief.",
        },
        {
            number: "03",
            title: "How to Matcha",
            category: "DMS2",
            image: "Assets/Work4.png",
            available: true,
            description:
                "This project develops an interactive infographic as a simulated matcha barista workshop, where users follow an 8-step process to create a matcha latte. Each step is structured as a task-based interaction — selecting ingredients, preparing components, and assembling the drink — guided by an illustrated barista. " +
                "The design focuses on delivering instructional content through interaction, ensuring each action directly supports understanding of the process. Ingredient choices allow users to customize their drink while learning how each component affects the final result.",
            links: [
                {
                    url: "https://www.figma.com/proto/3yB1K3NGa7fzJOa4C3nURH/Main-Project?node-id=1541-1488&viewport=838%2C186%2C0.05&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1477%3A1330&page-id=1%3A2",
                    label: "Play",
                },
                {
                    url: "https://youtu.be/_-kO2L2hXl0",
                    label: "Video",
                },
            ],
        },
        {
            number: "04",
            title: "Pixiel",
            category: "Sound",
            image: "Assets/Work6.png",
            available: true,
            description:
                "An old idea in Sound Design class about Pixiels - a tiny mythical creature, who sneaks into a family's house. After being spotted by the family's playful dog, the Pixie must run through the house to escape.",
        },
        {
            number: "05",
            title: "Original Character",
            category: "Personal",
            image: "Assets/Work7.png",
            available: true,
            description: "My own original character sketch.",
        },
        {
            number: "06",
            title: "Anatomy",
            category: "Personal",
            image: "Assets/Work8.png",
            available: true,
            description: "Practice anatomy sketch.",
        },
    ],

    interactive: [
        {
            number: "01",
            title: "My Mistress' Eyes",
            category: "Interactive",
            image: "Assets/Work1.png",
            available: true,
            description:
                "A love inspired by Shakespeare's Sonnet 130, the honesty of love being greater than the idealized beauty of love. Poetry can be imagined in words, but in this project, a love inspired by Sonnet 130 is imagined in space. " +
                "The Sonnet 130 inspired website project explores the interaction of poetry in space, through a sequence of landscapes developed to echo the imagery and feeling of the Sonnet. This website project was developed using HTML, CSS, JavaScript and the animation library GSAP. The project explores how interaction can be used to give classic poetry a new digital form.",
            links: [
                {
                    url: "https://tvanty124.github.io/My-mistress-eyes-are-nothing-like-the-sun/",
                    label: "My mistress' eyes are nothing like the sun",
                },
            ],
        },
        {
            number: "02",
            title: "How to Matcha",
            category: "DMS2",
            image: "Assets/Work4.png",
            available: true,
            description:
                "This project develops an interactive infographic as a simulated matcha barista workshop, where users follow an 8-step process to create a matcha latte. Each step is structured as a task-based interaction — selecting ingredients, preparing components, and assembling the drink — guided by an illustrated barista. " +
                "The design focuses on delivering instructional content through interaction, ensuring each action directly supports understanding of the process. Ingredient choices allow users to customize their drink while learning how each component affects the final result.",
            links: [
                {
                    url: "https://www.figma.com/proto/3yB1K3NGa7fzJOa4C3nURH/Main-Project?node-id=1541-1488&viewport=838%2C186%2C0.05&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1477%3A1330&page-id=1%3A2",
                    label: "Play",
                },
                {
                    url: "https://youtu.be/_-kO2L2hXl0",
                    label: "Video",
                },
            ],
        },
        {
            number: "03",
            title: "We the people",
            category: "DMS2",
            image: "Assets/Work5.png",
            available: true,
            description:
                "WE THE PEOPLE is an interactive fundraising event website that raises awareness of the humanitarian impact of war in Palestine through visual storytelling, immersive interaction, and collective participation. " +
                "The experience combines documentary photography, exhibition-based navigation, fundraising activities, live performances, and interactive spaces such as galleries and message walls to guide users through narratives of displacement, survival, grief, and resilience.",
            links: [
                {
                    url: "https://www.figma.com/proto/nMvezFoxrPK5asKQKSPYst/Main-Project?page-id=4374%3A6030&node-id=4374-6069&viewport=-890%2C-657%2C0.38&scaling=scale-down&content-scaling=fixed",
                    label: "We the people",
                },
            ],
        },
    ],

    video: [
        {
            number: "01",
            title: "A Day",
            category: "Digital Video",
            image: "Assets/Video.png",
            available: true,
            description:
                "A video about an ordinary day when you constantly struggle and feel lost and isolated in the middle of a bustling city.",
            links: [
                {
                    url: "https://youtu.be/ra7ygbWWaQI",
                    label: "A Day",
                },
            ],
        },
    ],

    animation: [
        {
            number: "01",
            title: "Vietnamese Dragon",
            category: "DMS1",
            image: "Assets/Work2.png",
            available: true,
            description:
                "My research about Vietnamese food revealed that different areas of Vietnam maintain their own traditional dishes. I decided to use that diversity as the main theme of my project. The Vietnamese dragon represents as Vietnamese because the S shape. " +
                "I lead the project that looks at the geography of Northern Vietnam, Central Vietnam and Southern Vietnam. The project shows how geography shapes each identity. The project turns climate, local resources and flavor into elements, like color, texture and shape, and builds a story that shows how a place influences cuisine.",
            links: [
                {
                    url: "https://youtube.com/shorts/188aZDvU1Co",
                    label: "Vietnamese Dragon",
                },
            ],
        },
        {
            number: "02",
            title: "Sky Pillar God",
            category: "DMS2",
            image: "Assets/Work.png",
            available: true,
            description:
                "Thần Trụ Trời / Sky Pillar God is a primordial deity who separates heaven and earth, transforming chaos into an ordered cosmos. The myth describes him building a massive pillar to lift the sky, with its remnants forming mountains and landscapes (Nguyễn 2018). " +
                "This reflects an early cosmological worldview where natural formations are understood as sacred traces of creation. It also emphasizes physical labor rather than magic, suggesting a cultural value placed on strength and transformation. The narrative reinforces how the environment is perceived as both natural and divine in origin.",
            links: [
                {
                    url: "https://youtube.com/shorts/0-0rOsY2Kvg",
                    label: "Sky Pillar God",
                },
            ],
        },
    ],

};

const worksListEl =
    document.getElementById("worksList");

const worksImage =
    document.getElementById("worksImage");

const worksFrame =
    document.getElementById("worksFrame");

const worksMobileEyebrow =
    document.getElementById("worksMobileEyebrow");

const worksMobileTitle =
    document.getElementById("worksMobileTitle");

const worksPrevBtn =
    document.getElementById("worksPrevBtn");

const worksNextBtn =
    document.getElementById("worksNextBtn");

const worksMoreDetails =
    document.getElementById("worksMoreDetails");

const worksPage =
    document.getElementById("worksPage");

const portfolioPageEl =
    document.getElementById("portfolioPage");

const libraryPage =
    document.getElementById("libraryPage");

const aboutPage =
    document.getElementById("aboutPage");

const navIris =
    document.getElementById("navIris");

let activeWorkIndex = 0;

let currentPage = "hero";

let currentWorksList = worksFolders.art;

function renderWorksList() {

    worksListEl.innerHTML = "";

    currentWorksList.forEach((work, index) => {

        const item =
            document.createElement("li");

        item.className = "works-item";
        const enterDelay =
            (0.22 + index * 0.08).toFixed(2);

        item.style.transitionDelay =
            `${enterDelay}s, 0s, 0s`;

        const marker =
            document.createElement("span");

        marker.className =
            "works-item-marker";

        const number =
            document.createElement("span");

        number.className =
            "works-item-number";

        number.textContent =
            work.number;

        const title =
            document.createElement("span");

        title.className = "works-item-title";

        title.textContent =
            work.title;

        const category =
            document.createElement("span");

        category.className =
            "works-item-category";

        category.textContent =
            work.category;

        item.appendChild(marker);

        item.appendChild(number);

        item.appendChild(title);

        item.appendChild(category);

        item.addEventListener(
            "mouseenter",
            () => item.classList.add("is-hover")
        );

        item.addEventListener(
            "mouseleave",
            () => item.classList.remove("is-hover")
        );

        item.addEventListener(
            "click",
            () => selectWork(index)
        );

        worksListEl.appendChild(item);

    });

}

function updateMoreDetailsState(work) {

    worksMoreDetails.classList.toggle(
        "is-disabled",
        !work.available
    );

    worksMoreDetails.classList.remove(
        "is-revealed"
    );

    void worksMoreDetails.offsetWidth;

    setTimeout(

        () => {

            worksMoreDetails.classList.add(
                "is-revealed"
            );

        },

        30

    );

}

function applyWorkToPanel(work) {

    worksMobileEyebrow.textContent =
        `${work.number} / ${work.category}`;

    worksMobileTitle.textContent =
        work.title;

    if (work.available) {

        worksFrame.classList.remove(
            "is-coming-soon"
        );

        worksImage.src = work.image;

        worksImage.alt = work.title;

        setTimeout(

            () => {

                worksImage.classList.add(
                    "is-shown"
                );

            },

            30

        );

    } else {

        worksImage.classList.remove(
            "is-shown"
        );

        worksFrame.classList.add(
            "is-coming-soon"
        );

    }

    updateMoreDetailsState(work);

}

function updateWorksPanel(index, isInitial) {

    const work = currentWorksList[index];

    if (isInitial) {

        applyWorkToPanel(work);

        return;

    }

    worksImage.classList.remove(
        "is-shown"
    );

    worksFrame.classList.remove(
        "is-coming-soon"
    );

    setTimeout(

        () => applyWorkToPanel(work),

        220

    );

}

function selectWork(index) {

    if (index === activeWorkIndex) {

        return;

    }

    activeWorkIndex = index;

    [...worksListEl.children].forEach(

        (item, i) => {

            item.classList.toggle(
                "is-active",
                i === index
            );

        }

    );

    updateWorksPanel(index, false);

}

function stepActiveWork(step) {

    const total = currentWorksList.length;

    if (total === 0) {

        return;

    }

    const nextIndex =
        (activeWorkIndex + step + total) % total;

    selectWork(nextIndex);

}

worksPrevBtn.addEventListener(
    "click",
    () => stepActiveWork(-1)
);

worksNextBtn.addEventListener(
    "click",
    () => stepActiveWork(1)
);

function makeWorksSwipeable(el) {

    let startX = 0;

    let startY = 0;

    let tracking = false;

    el.addEventListener(

        "pointerdown",

        (event) => {

            tracking = true;

            startX = event.clientX;

            startY = event.clientY;

        }

    );

    el.addEventListener(

        "pointerup",

        (event) => {

            if (!tracking) {

                return;

            }

            tracking = false;

            const dx = event.clientX - startX;

            const dy = event.clientY - startY;

            if (
                Math.abs(dx) > 55 &&
                Math.abs(dx) > Math.abs(dy)
            ) {

                stepActiveWork(dx < 0 ? 1 : -1);

            }

        }

    );

}

makeWorksSwipeable(
    document.querySelector(".works-detail-panel")
);

renderWorksList();

updateWorksPanel(activeWorkIndex, true);

/*WORKS — folders landing view*/

const worksFoldersView =
    document.getElementById("worksFoldersView");

const worksListView =
    document.getElementById("worksListView");

const worksBackToFolders =
    document.getElementById("worksBackToFolders");

function zoomIntoPaperAndShowList(folderEl) {

    const paperEl =
        folderEl.querySelector(".works-folder-paper");

    const rect = paperEl.getBoundingClientRect();

    const clone =
        document.createElement("div");

    clone.className = "works-folder-zoom-clone";

    clone.style.left = `${rect.left}px`;

    clone.style.top = `${rect.top}px`;

    clone.style.width = `${rect.width}px`;

    clone.style.height = `${rect.height}px`;

    document.body.appendChild(clone);

    void clone.offsetWidth;

    const targetSize =
        Math.max(window.innerWidth, window.innerHeight) * 1.6;

    clone.style.left = `${(window.innerWidth - targetSize) / 2}px`;

    clone.style.top = `${(window.innerHeight - targetSize) / 2}px`;

    clone.style.width = `${targetSize}px`;

    clone.style.height = `${targetSize}px`;

    clone.style.borderRadius = "0";

    const folderId = folderEl.dataset.folder;

    setTimeout(

        () => {
            openWorksFolder(folderId);

            worksFoldersView.style.display = "none";

            worksListView.style.display = "grid";

            clone.classList.add("is-fading");

            setTimeout(

                () => clone.remove(),

                320

            );

        },

        500

    );

}

function openWorksFolder(folderId) {

    currentWorksList =
        worksFolders[folderId] || worksFolders.art;

    activeWorkIndex = 0;

    renderWorksList();

    updateWorksPanel(0, true);

    const hasMultiple = currentWorksList.length > 1;

    worksPrevBtn.classList.toggle("is-hidden", !hasMultiple);

    worksNextBtn.classList.toggle("is-hidden", !hasMultiple);
    worksPage.classList.remove("works-visible");

    void worksPage.offsetWidth;

    setTimeout(

        () => {

            worksPage.classList.add("works-visible");

        },

        30

    );

}

document.querySelectorAll(
    ".works-folder-item"
).forEach((folderEl) => {

    folderEl.addEventListener(

        "click",

        () => {

            zoomIntoPaperAndShowList(folderEl);

        }

    );

});

function goBackToWorksFolders(event) {

    navigateBetweenPages(
        worksFoldersView,
        worksListView,
        event,
        null
    );

}

worksBackToFolders.addEventListener(
    "click",
    goBackToWorksFolders
);

const worksMobileBackBtn =
    document.getElementById("worksMobileBackBtn");

worksMobileBackBtn.addEventListener(
    "click",
    goBackToWorksFolders
);

function navigateBetweenPages(
    showEl,
    hideEl,
    originEvent,
    replayEntranceClass,
    showDisplay
) {

    const x =
        originEvent
            ? (originEvent.clientX / window.innerWidth) * 100
            : 50;

    const y =
        originEvent
            ? (originEvent.clientY / window.innerHeight) * 100
            : 50;

    navIris.style.setProperty(
        "--nix",
        `${x}%`
    );

    navIris.style.setProperty(
        "--niy",
        `${y}%`
    );

    navIris.classList.add(
        "nav-iris-active"
    );

    setTimeout(

        () => {

            hideEl.style.display = "none";

            showEl.style.display = showDisplay || "block";

            if (showEl === libraryPage) {

                libraryPage.scrollTop = 0;

                requestLibraryScrollFocusUpdate();

            }
            if (showEl === aboutPage) {

                aboutPage.scrollTop = 0;

            }

            if (replayEntranceClass) {

                showEl.classList.remove(
                    replayEntranceClass
                );

                void showEl.offsetWidth;

            }

            setTimeout(

                () => {

                    if (replayEntranceClass) {

                        showEl.classList.add(
                            replayEntranceClass
                        );

                    }

                    navIris.classList.remove(
                        "nav-iris-active"
                    );

                },

                30

            );

        },

        750

    );

}

function pageElementFor(name) {

    if (name === "works") {

        return worksPage;

    }

    if (name === "library") {

        return libraryPage;

    }

    if (name === "about") {

        return aboutPage;

    }

    return portfolioPageEl;

}

function goToPage(name, originEvent) {

    hideAboutGamePage();

    if (name === currentPage) {

        if (name === "about") {

            aboutPage.scrollTop = 0;

        } else if (name === "library") {

            libraryPage.scrollTop = 0;

            requestLibraryScrollFocusUpdate();

        } else if (name === "works" &&
            worksListView.style.display === "grid") {
            goBackToWorksFolders(originEvent);

        }

        return;

    }

    const showEl = pageElementFor(name);

    const hideEl = pageElementFor(currentPage);

    const replayClass =
        name === "works"
            ? "works-visible"
            : null;

    if (name === "works") {

        worksListView.style.display = "none";

        worksFoldersView.style.display = "";

    }

    if (name === "about") {
        resetAboutGame();

        resetAboutTv();

    }

    currentPage = name;

    navigateBetweenPages(
        showEl,
        hideEl,
        originEvent,
        replayClass
    );

}

document.querySelectorAll(
    'a[href="#works"]'
).forEach((link) => {

    link.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            goToPage("works", event);

        }
    );

});

document.querySelectorAll(
    'a[href="#library"]'
).forEach((link) => {

    link.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            goToPage("library", event);

        }
    );

});

document.querySelectorAll(
    'a[href="#about"]'
).forEach((link) => {

    link.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            goToPage("about", event);

        }
    );

});


document.querySelectorAll(
    'a[href="#contact"]'
).forEach((link) => {

    link.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            const alreadyOnAbout = currentPage === "about";

            goToPage("about", event);

            const scrollToContact = () => {

                const contactSection =
                    document.getElementById("aboutContactSection");

                if (contactSection) {

                    contactSection.scrollIntoView(
                        { behavior: "smooth", block: "start" }
                    );

                }

            };

            if (alreadyOnAbout) {

                scrollToContact();

            } else {

                setTimeout(scrollToContact, 800);

            }

        }
    );

});

document.getElementById(
    "logoLink"
).addEventListener(
    "click",
    (event) => {

        if (currentPage === "hero") {

            return;

        }

        event.preventDefault();

        goToPage("hero", event);

    }
);

worksMoreDetails.addEventListener(
    "click",
    (event) => {

        event.preventDefault();

        if (
            worksMoreDetails.classList.contains(
                "is-disabled"
            )
        ) {

            return;

        }
        const activeImage =
            currentWorksList[activeWorkIndex].image;

        const focusIndex =
            worksData.findIndex(
                (work) => work.image === activeImage
            );

        goToPage("library", event);

        if (focusIndex !== -1) {

            setTimeout(

                () => focusLibraryWindow(focusIndex),

                900

            );

        }

    }
);

/*LIBRARY WINDOWS*/

const libraryCanvas =
    document.getElementById("libraryCanvas");

const libraryBackdrop =
    document.getElementById("libraryBackdrop");

const libraryPrev =
    document.getElementById("libraryPrev");

const libraryNext =
    document.getElementById("libraryNext");

const libraryLayout = [
    { left: "6%", top: "14%" },
    { left: "30%", top: "26%" },
    { left: "12%", top: "50%" },
    { left: "48%", top: "12%" },
    { left: "54%", top: "46%" },
    { left: "22%", top: "62%" },
    { left: "60%", top: "20%" },
    { left: "40%", top: "58%" },
    { left: "66%", top: "48%" },
    { left: "16%", top: "32%" },
];

let libZCounter = 100;

let focusedWindowIndex = null;

const libWindowEls = [];

function bringToFront(windowEl) {

    libZCounter += 1;

    windowEl.style.zIndex = String(libZCounter);

}

const topbarH = 58;

function layoutFocusedWindow(windowEl) {

    const imgEl =
        windowEl.querySelector(".lib-window-img");

    const naturalW = imgEl.naturalWidth || 1600;

    const naturalH = imgEl.naturalHeight || 900;

    const ratio = naturalW / naturalH;

    const isFixedPositioned = window.innerWidth <= 900;

    const isStackedLayout = window.innerWidth <= 520;

    const topMargin = 16;

    const bottomMargin = 16;

    const availTop = isFixedPositioned ? topbarH : 0;

    const availH =
        window.innerHeight - topbarH - topMargin - bottomMargin;

    let targetWidth;

    let imgW;

    if (isStackedLayout) {

        const chromeH = 38; 

        const bodyPaddingV = 20 * 2;

        const bodyPaddingH = 20 * 2;

        targetWidth = Math.min(window.innerWidth * 0.94, 480);

        const imgAreaH =
            Math.max(100, availH * 0.62 - chromeH - bodyPaddingV);

        imgW = targetWidth - bodyPaddingH;

        imgEl.style.height = `${imgAreaH}px`;

    } else {

        const chromeH = 38 + 30 * 2;

        const textColW = window.innerWidth <= 900 ? 260 : 340;

        const gapW = 26;

        const paddingW = 30 * 2;

        const maxWinW = window.innerWidth * 0.94;

        const maxImgW =
            maxWinW - textColW - gapW - paddingW;

        const maxImgH = Math.max(100, availH - chromeH);

        imgW = maxImgW;

        let imgH = imgW / ratio;

        if (imgH > maxImgH) {

            imgH = maxImgH;

            imgW = imgH * ratio;

        }

        targetWidth =
            imgW + textColW + gapW + paddingW;

        imgEl.style.height = "";

    }

    const targetLeft =
        (window.innerWidth - targetWidth) / 2;

    windowEl.style.width = `${targetWidth}px`;

    windowEl.style.left = `${targetLeft}px`;

    windowEl.style.top = `${availTop + topMargin}px`;

    windowEl.style.maxHeight = `${availH}px`;

    imgEl.style.width = `${imgW}px`;

}

function focusLibraryWindow(index) {

    const windowEl = libWindowEls[index];

    if (!windowEl || focusedWindowIndex === index) {

        return;

    }

    if (focusedWindowIndex !== null) {

        unfocusLibraryWindow(focusedWindowIndex, false);

    }

    windowEl.dataset.savedLeft = windowEl.style.left;

    windowEl.dataset.savedTop = windowEl.style.top;

    windowEl.dataset.savedWidth = windowEl.style.width;

    layoutFocusedWindow(windowEl);

    windowEl.classList.add("is-focused");

    windowEl.classList.add("is-expanded");

    bringToFront(windowEl);

    libraryBackdrop.classList.add("is-active");

    libraryPrev.classList.add("is-visible");

    libraryNext.classList.add("is-visible");

    focusedWindowIndex = index;

}

window.addEventListener(

    "resize",

    () => {

        if (focusedWindowIndex === null) {

            return;

        }

        const windowEl = libWindowEls[focusedWindowIndex];

        if (windowEl) {

            layoutFocusedWindow(windowEl);

        }

    }

);

function unfocusLibraryWindow(index, instant) {

    const windowEl = libWindowEls[index];

    if (!windowEl) {

        return;

    }

    const imgEl =
        windowEl.querySelector(".lib-window-img");

    if (instant) {

        windowEl.style.transition = "none";

        imgEl.style.transition = "none";

    }

    windowEl.style.left =
        windowEl.dataset.savedLeft;

    windowEl.style.top =
        windowEl.dataset.savedTop;

    windowEl.style.width =
        windowEl.dataset.savedWidth;

    windowEl.style.maxHeight = "";

    imgEl.style.width = "";

    imgEl.style.height = "";

    windowEl.classList.remove("is-focused");

    windowEl.classList.remove("is-expanded");

    if (instant) {

        void windowEl.offsetWidth;

        setTimeout(

            () => {

                windowEl.style.transition = "";

                imgEl.style.transition = "";

            },

            30

        );

    }

    libraryBackdrop.classList.remove("is-active");

    libraryPrev.classList.remove("is-visible");

    libraryNext.classList.remove("is-visible");

    if (focusedWindowIndex === index) {

        focusedWindowIndex = null;

    }

}

function makeSwipeable(windowEl) {

    let startX = 0;

    let startY = 0;

    let tracking = false;

    windowEl.addEventListener(

        "pointerdown",

        (event) => {

            if (!windowEl.classList.contains("is-focused")) {

                return;

            }

            tracking = true;

            startX = event.clientX;

            startY = event.clientY;

        }

    );

    windowEl.addEventListener(

        "pointerup",

        (event) => {

            if (!tracking) {

                return;

            }

            tracking = false;

            const dx = event.clientX - startX;

            const dy = event.clientY - startY;

            if (
                Math.abs(dx) > 55 &&
                Math.abs(dx) > Math.abs(dy)
            ) {

                stepFocusedWork(dx < 0 ? 1 : -1);

            }

        }

    );

}

function makeWindowDraggable(windowEl, titlebar) {

    let dragging = false;

    let startX = 0;

    let startY = 0;

    let originLeft = 0;

    let originTop = 0;

    titlebar.addEventListener(

        "pointerdown",

        (event) => {

            if (windowEl.classList.contains("is-focused")) {

                return;

            }

            if (event.target.closest(".lib-window-close")) {

                return;

            }

            dragging = true;

            bringToFront(windowEl);

            const rect = windowEl.getBoundingClientRect();

            startX = event.clientX;

            startY = event.clientY;

            originLeft = rect.left;

            originTop = rect.top - 58;

            windowEl.style.transition = "none";

            titlebar.setPointerCapture(event.pointerId);

        }

    );

    titlebar.addEventListener(

        "pointermove",

        (event) => {

            if (!dragging) {

                return;

            }

            const dx = event.clientX - startX;

            const dy = event.clientY - startY;

            windowEl.style.left = `${originLeft + dx}px`;

            windowEl.style.top = `${originTop + dy}px`;

        }

    );

    const stopDragging = () => {

        if (!dragging) {

            return;

        }

        dragging = false;

        windowEl.style.transition = "";

    };

    titlebar.addEventListener("pointerup", stopDragging);

    titlebar.addEventListener("pointercancel", stopDragging);

}

function renderLibraryWindows() {

    libraryCanvas.innerHTML = "";

    worksData.forEach((work, index) => {

        const windowEl =
            document.createElement("div");

        windowEl.className = "lib-window";

        const layout =
            libraryLayout[index % libraryLayout.length];

        windowEl.style.left = layout.left;

        windowEl.style.top = layout.top;

        const titlebar =
            document.createElement("div");

        titlebar.className = "lib-window-titlebar";

        const closeBtn =
            document.createElement("button");

        closeBtn.type = "button";

        closeBtn.className = "lib-window-close";

        closeBtn.setAttribute(
            "aria-label",
            "Close"
        );

        const closeIcon =
            document.createElement("img");

        closeIcon.src = "Assets/X.png";

        closeIcon.alt = "";

        closeBtn.appendChild(closeIcon);

        closeBtn.addEventListener(

            "click",

            (event) => {

                event.stopPropagation();

                unfocusLibraryWindow(index, true);

            }

        );

        titlebar.appendChild(closeBtn);

        const body =
            document.createElement("div");

        body.className = "lib-window-body";

        const img =
            document.createElement("img");

        img.className = "lib-window-img";

        img.src = work.image;

        img.alt = work.title;

        const info =
            document.createElement("div");

        info.className = "lib-window-info";

        const caption =
            document.createElement("p");

        caption.className = "lib-window-caption";

        caption.textContent = work.title;

        const description =
            document.createElement("p");

        description.className =
            "lib-window-description";

        description.textContent =
            work.description || "";

        info.appendChild(caption);

        info.appendChild(description);
        (work.links || []).forEach((linkData) => {

            const link =
                document.createElement("a");

            link.className = "lib-window-link";

            link.href = linkData.url;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.textContent = linkData.label;

            link.addEventListener(

                "click",

                (event) => event.stopPropagation()

            );

            info.appendChild(link);

        });

        body.appendChild(img);

        body.appendChild(info);

        body.addEventListener(

            "click",

            () => focusLibraryWindow(index)

        );

        windowEl.appendChild(titlebar);

        windowEl.appendChild(body);

        libraryCanvas.appendChild(windowEl);

        libWindowEls[index] = windowEl;

        makeWindowDraggable(windowEl, titlebar);

        makeSwipeable(windowEl);

    });

}

libraryBackdrop.addEventListener(

    "click",

    () => {

        if (focusedWindowIndex !== null) {

            unfocusLibraryWindow(focusedWindowIndex, true);

        }

    }

);

function stepFocusedWork(step) {

    if (focusedWindowIndex === null) {

        return;

    }

    const total = worksData.length;

    const oldIndex = focusedWindowIndex;

    const nextIndex =
        (oldIndex + step + total) % total;

    if (nextIndex === oldIndex) {

        return;

    }

    focusLibraryWindow(nextIndex);

}

libraryPrev.addEventListener(

    "click",

    (event) => {

        event.stopPropagation();

        stepFocusedWork(-1);

    }

);

libraryNext.addEventListener(

    "click",

    (event) => {

        event.stopPropagation();

        stepFocusedWork(1);

    }

);

renderLibraryWindows();

let libCenterTicking = false;

function updateLibraryScrollFocus() {

    libCenterTicking = false;

    if (window.innerWidth > 900 || !libWindowEls.length) {

        return;

    }

    const containerRect =
        libraryPage.getBoundingClientRect();

    const viewportCenterY =
        containerRect.top + containerRect.height / 2;

    let closestEl = null;

    let closestDist = Infinity;

    libWindowEls.forEach((windowEl) => {

        if (!windowEl || windowEl.classList.contains("is-focused")) {

            return;

        }

        const rect = windowEl.getBoundingClientRect();

        if (rect.height === 0) {

            return;

        }

        const dist =
            Math.abs((rect.top + rect.height / 2) - viewportCenterY);

        if (dist < closestDist) {

            closestDist = dist;

            closestEl = windowEl;

        }

    });

    libWindowEls.forEach((windowEl) => {

        if (windowEl) {

            windowEl.classList.toggle(
                "is-scroll-focus",
                windowEl === closestEl
            );

        }

    });

}

function requestLibraryScrollFocusUpdate() {

    if (libCenterTicking) {

        return;

    }

    libCenterTicking = true;

    requestAnimationFrame(updateLibraryScrollFocus);

}

libraryPage.addEventListener(
    "scroll",
    requestLibraryScrollFocusUpdate,
    { passive: true }
);

window.addEventListener(
    "resize",
    requestLibraryScrollFocusUpdate
);

const leaveSection =
    document.getElementById("leaveSection");

const leaveMarqueeTrack =
    document.getElementById("leaveMarqueeTrack");

const leaveLinesTrack =
    document.getElementById("leaveLinesTrack");

const leaveHeadingLines =
    [...document.querySelectorAll("#leaveHeading .leave-line")];

const leaveSubtitle =
    document.querySelector(".leave-subtitle");

const leaveContinueBtn =
    document.getElementById("leaveContinueBtn");

function buildLeaveMarquee() {

    const repeats =
        Math.max(
            8,
            Math.ceil((window.innerWidth * 2) / 140)
        );

    let html = "";

    for (let i = 0; i < repeats; i++) {

        html +=
            '<span class="leave-marquee-word">WAIT&nbsp;&nbsp;A&nbsp;&nbsp;MINUTE</span>';

    }

    leaveMarqueeTrack.innerHTML = html;

}

function buildLeaveLines() {

    const count =
        Math.max(
            10,
            Math.ceil(window.innerWidth / 90)
        );

    const widths = [];

    for (let i = 0; i < count; i++) {

        widths.push(
            20 + Math.floor(Math.random() * 90)
        );

    }

    let html = "";

    for (let rep = 0; rep < 2; rep++) {

        widths.forEach((w) => {

            html +=
                `<span style="width:${w}px"></span>`;

        });

    }

    leaveLinesTrack.innerHTML = html;

}

buildLeaveMarquee();

buildLeaveLines();

let leaveRebuildTimer = null;

window.addEventListener(

    "resize",

    () => {

        clearTimeout(leaveRebuildTimer);

        leaveRebuildTimer =
            setTimeout(

                () => {

                    buildLeaveMarquee();

                    buildLeaveLines();

                },

                200

            );

    }

);

function clamp01(n) {

    return Math.max(0, Math.min(1, n));

}

const HEADING_STAGGER = 0.044;

const HEADING_DURATION = 0.220;

function updateLeaveProgress() {

    const rect = leaveSection.getBoundingClientRect();

    const maxScroll =
        leaveSection.offsetHeight - window.innerHeight;

    const scrolled = -rect.top;

    const progress =
        maxScroll > 0
            ? clamp01(scrolled / maxScroll)
            : 0;

    leaveHeadingLines.forEach((line, i) => {

        const lineStart = i * HEADING_STAGGER;

        const lineEnd = lineStart + HEADING_DURATION;

        const lineProgress =
            clamp01(
                (progress - lineStart) / (lineEnd - lineStart)
            );

        line.style.opacity = lineProgress;

        line.style.transform =
            `translateY(${70 * (1 - lineProgress)}px)`;

    });

    const subtitleStart = 0.357;

    const subtitleProgress =
        clamp01((progress - subtitleStart) / 0.098);

    leaveSubtitle.style.opacity = subtitleProgress;

    leaveSubtitle.style.transform =
        `translateY(${20 * (1 - subtitleProgress)}px)`;

    leaveContinueBtn.classList.toggle(
        "is-revealed",
        progress > 0.929
    );

}

let leaveTicking = false;

function requestLeaveUpdate() {

    if (leaveTicking) {

        return;

    }

    leaveTicking = true;

    requestAnimationFrame(

        () => {

            updateLeaveProgress();

            leaveTicking = false;

        }

    );

}

libraryPage.addEventListener(
    "scroll",
    requestLeaveUpdate,
    { passive: true }
);

window.addEventListener(
    "resize",
    requestLeaveUpdate
);

updateLeaveProgress();

leaveContinueBtn.addEventListener(

    "click",

    (event) => {

        goToPage("about", event);

    }

);

/*ABOUT PAGE*/

const aboutTerminalReset =
    document.getElementById("aboutTerminalReset");

const aboutTagEls =
    [...document.querySelectorAll(".about-tag")];

const aboutDropZone =
    document.getElementById("aboutDropZone");

const ABOUT_SKILLS = {
    "animator": "After Effects, Premiere Pro",
    "interactive-designer": "HTML, CSS, JS, GSAP",
    "designer": "Illustrator, Photoshop, Figma",
};
function isOverAboutDropZone(x, y) {

    const rect = aboutDropZone.getBoundingClientRect();

    return (
        x >= rect.left &&
        x <= rect.right &&
        y >= rect.top &&
        y <= rect.bottom
    );

}

function appendAboutLine(label, detail) {

    const lineEl =
        document.createElement("li");

    lineEl.className = "about-output-line";

    const labelEl =
        document.createElement("span");

    labelEl.className = "about-output-label";

    labelEl.textContent = label;

    const detailEl =
        document.createElement("span");

    detailEl.className = "about-output-detail";

    detailEl.textContent = ` — ${detail}`;

    lineEl.appendChild(labelEl);

    lineEl.appendChild(detailEl);

    aboutDropZone.appendChild(lineEl);

}

function resetAboutGame() {

    aboutDropZone.innerHTML = "";

    aboutDropZone.classList.remove("is-drop-target");

    aboutTagEls.forEach((tagEl) => {

        tagEl.classList.remove("is-consumed", "is-rejected", "is-dragging");

        tagEl.style.display = "";

        tagEl.style.transition = "";

        tagEl.style.transform = "";

        tagEl.style.opacity = "";

    });

}

function makeAboutTagDraggable(tagEl) {

    let dragging = false;

    let startX = 0;

    let startY = 0;

    let dx = 0;

    let dy = 0;

    let overZone = false;

    tagEl.addEventListener(

        "pointerdown",

        (event) => {

            if (tagEl.classList.contains("is-consumed")) {

                return;

            }

            dragging = true;

            startX = event.clientX;

            startY = event.clientY;

            tagEl.style.transition = "none";

            tagEl.classList.add("is-dragging");

            tagEl.setPointerCapture(event.pointerId);

        }

    );

    tagEl.addEventListener(

        "pointermove",

        (event) => {

            if (!dragging) {

                return;

            }

            dx = event.clientX - startX;

            dy = event.clientY - startY;

            tagEl.style.transform = `translate(${dx}px, ${dy}px)`;

            const nowOver =
                isOverAboutDropZone(event.clientX, event.clientY);

            if (nowOver !== overZone) {

                aboutDropZone.classList.toggle("is-drop-target", nowOver);

                overZone = nowOver;

            }

        }

    );

    function endDrag() {

        if (!dragging) {

            return;

        }

        dragging = false;

        tagEl.classList.remove("is-dragging");

        aboutDropZone.classList.remove("is-drop-target");

        const wasOverZone = overZone;

        overZone = false;

        const key = tagEl.dataset.key;

        if (wasOverZone && ABOUT_SKILLS[key]) {
            appendAboutLine(tagEl.textContent, ABOUT_SKILLS[key]);

            tagEl.classList.add("is-consumed");

            tagEl.style.transition =
                "opacity 0.3s ease, transform 0.3s ease";

            tagEl.style.transform =
                `translate(${dx}px, ${dy}px) scale(0.6)`;

            tagEl.style.opacity = "0";

            setTimeout(

                () => {

                    tagEl.style.display = "none";

                },

                300

            );

        } else if (wasOverZone) {

            tagEl.style.setProperty("--dx", `${dx}px`);

            tagEl.style.setProperty("--dy", `${dy}px`);

            tagEl.classList.add("is-rejected");

        } else {

            tagEl.style.transition =
                "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)";

            tagEl.style.transform = "translate(0, 0)";

        }

    }

    tagEl.addEventListener("pointerup", endDrag);

    tagEl.addEventListener("pointercancel", endDrag);

    tagEl.addEventListener(

        "animationend",

        (event) => {

            if (event.animationName === "aboutTagReject") {

                tagEl.classList.remove("is-rejected");

                tagEl.style.transform = "";

            }

        }

    );

}

aboutTagEls.forEach(makeAboutTagDraggable);

aboutTerminalReset.addEventListener(
    "click",
    resetAboutGame
);

(function setupCursorTrail() {

    const prefersReducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {

        return;

    }

    let lastX = null;

    let lastY = null;

    const MIN_SPACING = 14;

    function spawnTrailDot(x, y) {

        const dot =
            document.createElement("div");

        dot.className = "cursor-trail-dot";

        dot.style.left = `${x}px`;

        dot.style.top = `${y}px`;

        dot.addEventListener(
            "animationend",
            () => dot.remove()
        );

        document.body.appendChild(dot);

    }

    window.addEventListener(

        "pointermove",

        (event) => {

            if (event.pointerType !== "mouse") {

                return;

            }

            const x = event.clientX;

            const y = event.clientY;

            if (lastX !== null) {

                const dx = x - lastX;

                const dy = y - lastY;

                if (Math.sqrt(dx * dx + dy * dy) < MIN_SPACING) {

                    return;

                }

            }

            lastX = x;

            lastY = y;

            spawnTrailDot(x, y);

        },

        { passive: true }

    );

})();

const aboutTvFrame =
    document.getElementById("aboutTvFrame");

const aboutTvHeading =
    document.getElementById("aboutTvHeading");

const aboutTvVideo =
    document.getElementById("aboutTvVideo");

const aboutTvSurface =
    document.getElementById("aboutTvSurface");

const aboutTvClickMe =
    document.getElementById("aboutTvClickMe");

let aboutTvRunning = false;

let aboutTvTimers = [];

function clearAboutTvTimers() {

    aboutTvTimers.forEach((timerId) => clearTimeout(timerId));

    aboutTvTimers = [];

}

function startAboutTvSequence() {

    if (aboutTvRunning) {

        return;

    }

    aboutTvRunning = true;

    aboutTvVideo.currentTime = 0;

    aboutTvVideo.play().catch(() => {
    });

    aboutTvTimers.push(
        setTimeout(
            () => {
                aboutTvHeading.classList.add("is-revealed");
            },
            1000
        )
    );

    aboutTvTimers.push(
        setTimeout(
            () => {
                aboutTvVideo.classList.add("is-hidden");
                aboutTvVideo.pause();
                aboutTvSurface.classList.add("is-active");
                aboutTvClickMe.classList.add("is-active");
            },
            3000
        )
    );

}

function resetAboutTv() {

    aboutTvRunning = false;

    clearAboutTvTimers();

    aboutTvHeading.classList.remove("is-revealed");

    aboutTvSurface.classList.remove("is-active");

    aboutTvClickMe.classList.remove("is-active");

    aboutTvVideo.classList.remove("is-hidden");

    aboutTvVideo.pause();

    aboutTvVideo.currentTime = 0;

}

const aboutTvObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {
            if (entry.intersectionRatio >= 0.97) {

                startAboutTvSequence();

            } else {

                resetAboutTv();

            }

        });

    },

    { threshold: [0, 0.97, 1] }

);

aboutTvObserver.observe(aboutTvFrame);

const aboutGamePage =
    document.getElementById("aboutGamePage");

function zoomIntoTvAndShowGame() {

    const rect =
        aboutTvSurface.getBoundingClientRect();

    const clone =
        document.createElement("div");

    clone.className = "about-tv-zoom-clone";

    clone.style.left = `${rect.left}px`;

    clone.style.top = `${rect.top}px`;

    clone.style.width = `${rect.width}px`;

    clone.style.height = `${rect.height}px`;

    document.body.appendChild(clone);

    void clone.offsetWidth;

    const targetSize =
        Math.max(window.innerWidth, window.innerHeight) * 1.6;

    clone.style.left = `${(window.innerWidth - targetSize) / 2}px`;

    clone.style.top = `${(window.innerHeight - targetSize) / 2}px`;

    clone.style.width = `${targetSize}px`;

    clone.style.height = `${targetSize}px`;

    clone.style.borderRadius = "0";

    setTimeout(

        () => {

            aboutGamePage.style.display = "block";

            void aboutGamePage.offsetWidth;

            clone.classList.add("is-fading");

            setTimeout(
                () => clone.remove(),
                320
            );

        },

        500

    );

}

aboutTvClickMe.addEventListener("click", zoomIntoTvAndShowGame);

const aboutGameBackBtn =
    document.getElementById("aboutGameBackBtn");

const aboutGameBackLink =
    document.getElementById("aboutGameBackLink");

const aboutGameRestartBtn =
    document.getElementById("aboutGameRestartBtn");

const aboutGameStartBtn =
    document.getElementById("aboutGameStartBtn");

const aboutGameItemsContainer =
    document.getElementById("aboutGameItems");

const aboutGameItemEls =
    [...document.querySelectorAll(".about-game-item")];

const aboutGameBasket =
    document.getElementById("aboutGameBasket");

aboutGameItemEls.forEach((itemEl) => {

    itemEl.dataset.origLeft = itemEl.style.left;

    itemEl.dataset.origTop = itemEl.style.top;

    itemEl.dataset.origTransform = itemEl.style.transform;

});

let aboutGameTimers = [];

const GAME_FALL_SPEED = 2.5;

const ABOUT_GAME_CAPTIONS = {
    gameItem1: "My tiny cute dog.",
    gameItem2: "My dog but not cute like his brother.",
    gameItem3: "My prize in table tennis.",
    gameItem4: "Fun fact: My name in Vietnamese means Cloud.",
    gameItem5: "My best friends.",
};

let aboutGameNoteZ = 30;

const aboutGameSpawnedNotes = new Set();

let aboutGameOpenNoteCount = 0;

function makeAboutGameNoteDraggable(noteEl) {

    let dragging = false;

    let startX = 0;

    let startY = 0;

    let startLeft = 0;

    let startTop = 0;

    noteEl.addEventListener(

        "pointerdown",

        (event) => {

            if (event.target.closest(".about-game-note-close")) {

                return;

            }

            dragging = true;

            aboutGameNoteZ += 1;

            noteEl.style.zIndex = String(aboutGameNoteZ);

            noteEl.classList.add("is-dragging");

            const rect = noteEl.getBoundingClientRect();

            startX = event.clientX;

            startY = event.clientY;

            startLeft = rect.left;

            startTop = rect.top;

            noteEl.style.left = `${startLeft}px`;

            noteEl.style.top = `${startTop}px`;

            noteEl.style.bottom = "auto";

            noteEl.setPointerCapture(event.pointerId);

        }

    );

    noteEl.addEventListener(

        "pointermove",

        (event) => {

            if (!dragging) {

                return;

            }

            const dx = event.clientX - startX;

            const dy = event.clientY - startY;

            noteEl.style.left = `${startLeft + dx}px`;

            noteEl.style.top = `${startTop + dy}px`;

        }

    );

    function endDrag() {

        dragging = false;

        noteEl.classList.remove("is-dragging");

    }

    noteEl.addEventListener("pointerup", endDrag);

    noteEl.addEventListener("pointercancel", endDrag);

}

function spawnAboutGameNote(itemId) {

    if (aboutGameSpawnedNotes.has(itemId)) {

        return;

    }

    aboutGameSpawnedNotes.add(itemId);

    const noteEl =
        document.createElement("div");

    noteEl.className = "about-game-note";

    noteEl.dataset.item = itemId;

    const stackOffset = aboutGameOpenNoteCount * 14;

    noteEl.style.left = `calc(4vw + ${stackOffset}px)`;

    noteEl.style.bottom = `calc(4vh + ${stackOffset}px)`;

    aboutGameOpenNoteCount += 1;

    aboutGameNoteZ += 1;

    noteEl.style.zIndex = String(aboutGameNoteZ);

    const closeBtn =
        document.createElement("button");

    closeBtn.type = "button";

    closeBtn.className = "about-game-note-close";

    closeBtn.setAttribute("aria-label", "Close");

    const closeIcon =
        document.createElement("img");

    closeIcon.src = "Assets/X.png";

    closeIcon.alt = "";

    closeBtn.appendChild(closeIcon);

    closeBtn.addEventListener(

        "click",

        () => {

            noteEl.remove();

            aboutGameOpenNoteCount =
                Math.max(0, aboutGameOpenNoteCount - 1);

        }

    );

    noteEl.appendChild(closeBtn);

    const textEl =
        document.createElement("p");

    textEl.className = "about-game-note-text";

    textEl.textContent = ABOUT_GAME_CAPTIONS[itemId] || "";

    noteEl.appendChild(textEl);

    aboutGamePage.appendChild(noteEl);

    makeAboutGameNoteDraggable(noteEl);

    requestAnimationFrame(() => {

        noteEl.classList.add("is-visible");

    });

}

function resetAboutGameNotes() {

    aboutGamePage
        .querySelectorAll(".about-game-note")
        .forEach((noteEl) => noteEl.remove());

    aboutGameSpawnedNotes.clear();

    aboutGameOpenNoteCount = 0;

}

function fallAboutGameItem(itemEl) {

    const startRect =
        itemEl.getBoundingClientRect();

    itemEl.style.position = "fixed";

    itemEl.style.left = `${startRect.left}px`;

    itemEl.style.top = `${startRect.top}px`;

    itemEl.style.transform = "none";

    itemEl.classList.add("is-falling");

    spawnAboutGameNote(itemEl.id);

    let lastTime = null;

    function step(timestamp) {

        if (!itemEl.classList.contains("is-falling")) {

            return;

        }

        if (lastTime === null) {

            lastTime = timestamp;

        }

        const dt =
            Math.min((timestamp - lastTime) / 1000, 0.05);

        lastTime = timestamp;

        const rect =
            itemEl.getBoundingClientRect();

        const newTop = rect.top + GAME_FALL_SPEED * dt;

        const basketRect =
            aboutGameBasket.getBoundingClientRect();

        const catchY =
            basketRect.top + basketRect.height * 0.55;

        const itemCenterX = rect.left + rect.width / 2;

        const withinBasketX =
            itemCenterX >= basketRect.left + basketRect.width * 0.12 &&
            itemCenterX <= basketRect.right - basketRect.width * 0.12;

        if (newTop + rect.height >= catchY && withinBasketX) {

            catchAboutGameItem(itemEl);

            return;

        }

        const floorY = window.innerHeight - rect.height - 4;

        if (newTop >= floorY) {

            itemEl.style.top = `${floorY}px`;

            itemEl.classList.remove("is-falling");

            itemEl.classList.add("is-missed");

            return;

        }

        itemEl.style.top = `${newTop}px`;

        requestAnimationFrame(step);

    }

    requestAnimationFrame(step);

}

function catchAboutGameItem(itemEl) {

    itemEl.classList.remove("is-falling");

    itemEl.classList.add("is-caught");

    const caughtCount =
        aboutGameBasket.querySelectorAll(".about-game-item.is-caught").length;

    const spin = Math.round((Math.random() - 0.5) * 14);

    const jitterPct = Math.round((Math.random() - 0.5) * 12);

    itemEl.style.width = "24%";

    itemEl.style.maxWidth = "24%";


    const ITEM_LIFT = {
        gameItem2: 8,
        gameItem3: 8,
    };

    const lift = ITEM_LIFT[itemEl.id] || 0;

    const topPct =
        Math.max(40, Math.min(62, 58 - caughtCount * 4 - lift));

    itemEl.style.position = "absolute";

    itemEl.style.left = `calc(50% + ${jitterPct}%)`;

    itemEl.style.top = `${topPct}%`;

    itemEl.style.bottom = "auto";

    itemEl.style.zIndex = "-1";

    itemEl.style.transform =
        `translate(-50%, -50%) rotate(${spin}deg)`;

    aboutGameBasket.appendChild(itemEl);

}

function scheduleAboutGameDrop(itemEl, delayMs) {

    return setTimeout(

        () => {

            itemEl.classList.add("is-wobbling");

            itemEl.addEventListener(

                "animationend",

                function onWobbleEnd() {

                    itemEl.removeEventListener("animationend", onWobbleEnd);

                    itemEl.classList.remove("is-wobbling");

                    fallAboutGameItem(itemEl);

                },

                { once: true }

            );

        },

        delayMs

    );

}

function startAboutFallGame() {

    aboutGameStartBtn.classList.add("is-hidden");

    const shuffled =
        [...aboutGameItemEls].sort(() => Math.random() - 0.5);

    let cumulative = 400;

    aboutGameTimers = shuffled.map((itemEl) => {

        const delay = cumulative;

        cumulative += 1500 + Math.random() * 700;

        return scheduleAboutGameDrop(itemEl, delay);

    });

}

function resetAboutFallGame() {

    aboutGameTimers.forEach((timerId) => clearTimeout(timerId));

    aboutGameTimers = [];

    aboutGameStartBtn.classList.remove("is-hidden");

    aboutGameItemEls.forEach((itemEl) => {

        itemEl.classList.remove(
            "is-wobbling",
            "is-falling",
            "is-caught",
            "is-missed"
        );

        itemEl.style.position = "";

        itemEl.style.left = itemEl.dataset.origLeft;

        itemEl.style.top = itemEl.dataset.origTop;

        itemEl.style.bottom = "";

        itemEl.style.zIndex = "";

        itemEl.style.width = "";

        itemEl.style.maxWidth = "";

        itemEl.style.transform = itemEl.dataset.origTransform;

        aboutGameItemsContainer.appendChild(itemEl);

    });

    aboutGameBasket.style.left = "";

    aboutGameBasket.style.transform = "";

    resetAboutGameNotes();

}

function hideAboutGamePage() {

    if (aboutGamePage.style.display === "none" ||
        !aboutGamePage.style.display) {

        return;

    }

    aboutGamePage.style.display = "none";

    resetAboutFallGame();

}

aboutGameStartBtn.addEventListener("click", startAboutFallGame);

aboutGameBackBtn.addEventListener("click", hideAboutGamePage);

aboutGameBackLink.addEventListener("click", hideAboutGamePage);

aboutGameRestartBtn.addEventListener("click", resetAboutFallGame);

let aboutGameBasketDragging = false;

let aboutGameBasketStartX = 0;

let aboutGameBasketStartLeft = 0;

aboutGameBasket.addEventListener(

    "pointerdown",

    (event) => {

        aboutGameBasketDragging = true;

        aboutGameBasket.classList.add("is-dragging");

        const rect =
            aboutGameBasket.getBoundingClientRect();

        aboutGameBasketStartX = event.clientX;

        aboutGameBasketStartLeft = rect.left;

        aboutGameBasket.style.left = `${rect.left}px`;

        aboutGameBasket.style.transform = "none";

        aboutGameBasket.setPointerCapture(event.pointerId);

    }

);

aboutGameBasket.addEventListener(

    "pointermove",

    (event) => {

        if (!aboutGameBasketDragging) {

            return;

        }

        const dx = event.clientX - aboutGameBasketStartX;

        const maxLeft = window.innerWidth - aboutGameBasket.offsetWidth;

        const newLeft =
            Math.max(0, Math.min(maxLeft, aboutGameBasketStartLeft + dx));

        aboutGameBasket.style.left = `${newLeft}px`;

    }

);

function endAboutGameBasketDrag() {

    aboutGameBasketDragging = false;

    aboutGameBasket.classList.remove("is-dragging");

}

aboutGameBasket.addEventListener("pointerup", endAboutGameBasketDrag);

aboutGameBasket.addEventListener("pointercancel", endAboutGameBasketDrag);