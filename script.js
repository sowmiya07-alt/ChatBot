
// ==========================
// SOUMYA AI - FINAL JS
// ==========================

// ELEMENTS
const chatBox = document.getElementById("chat-box");
const messageInput = document.getElementById("message");
const typing = document.getElementById("typing");
const newChatBtn = document.querySelector(".new-chat");
const searchInput = document.querySelector(".search-box input");
const historyContainer = document.querySelector(".history");

// STORAGE
let chats = JSON.parse(localStorage.getItem("chats")) || {};
let currentChat = "Chat 1";

// INIT FIRST CHAT
if (!chats[currentChat]) {
    chats[currentChat] = [];
}

// SAVE
function save() {
    localStorage.setItem("chats", JSON.stringify(chats));
}

// ==========================
// ADD MESSAGE
// ==========================
function addMessage(text, sender) {

    const div = document.createElement("div");
    div.className = "message " + sender;
    div.innerHTML = text;

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// ==========================
// BOT RESPONSE (50+ replies)
// ==========================
function getBotReply(msg) {

    msg = msg.toLowerCase();

    if (msg.includes("hello")) return "Hello 👋";
    if (msg.includes("hi")) return "Hi there!";
    if (msg.includes("how are you")) return "I'm fine 😊 How about you?";
    if (msg.includes("who are you")) return "I'm Sowmiya AI 🤖 you can ask me anything!";
    if (msg.includes("html")) return "HTML builds structure of websites. There is lot of tags we used here like<p>,<a>,<h1><h2><img> etc....";
    if (msg.includes("css")) return "CSS styles websites beautifully. here we use selectors,properties and values to style the wensites" ;
    if (msg.includes("javascript")) return "JavaScript adds interactivity. here we use variables,functions,loops,events,etc...";
    if (msg.includes("python")) return "Python is used in AI and backend.";
    if (msg.includes("bye")) return "Goodbye 👋 Have a great day!!";
    if (msg.includes("thanks")) return "You're welcome ❤️";
    if (msg.includes("help")) return "Tell me what you need help with.";
    if (msg.includes("ai")) return "AI means Artificial Intelligence 🤖";
    if (msg.includes("time")) return "I can't see real time yet.";
    if (msg.includes("joke")) return "Why did coder quit? Because he didn't get arrays 😂";
    if (msg.includes("html5")) return "HTML5 is a markup language used for structuring and presenting content.";
    if (msg.includes("markdown")) return "Markdown is a lightweight markup language.";
    if (msg.includes("yaml")) return "YAML is a human-readable data-serialization language.";
    if (msg.includes("xml")) return "XML is a markup language that defines a set of rules for encoding documents.";
    if (msg.includes("json")) return "JSON is an open standard file format and data interchange format.";
    if (msg.includes("graphql")) return "GraphQL is an open-source data query and manipulation language for APIs.";
    if (msg.includes("rest")) return "REST is a software architectural style.";
    if (msg.includes("api")) return "An API is a connection between computers or between computer programs.";
    if (msg.includes("database")) return "A database is an organized collection of data.";
    if (msg.includes("hacking")) return "Security hacking is the practice of exploiting computer vulnerabilities.";
    if (msg.includes("cybersecurity")) return "Computer security is the protection of computer systems and networks.";
    if (msg.includes("iot")) return "The Internet of things describes physical objects with sensors.";
    if (msg.includes("ar")) return "Augmented reality is an interactive experience of a real-world environment.";
    if (msg.includes("vr")) return "Virtual reality is a simulated experience that can be similar to or completely different from the real world.";
    if (msg.includes("ethereum")) return "Ethereum is a decentralized, open-source blockchain with smart contract functionality.";
    if (msg.includes("bitcoin")) return "Bitcoin is a decentralized digital currency.";
    if (msg.includes("cryptocurrency")) return "A cryptocurrency is a digital currency designed to work as a medium of exchange.";
    if (msg.includes("blockchain")) return "A blockchain is a growing list of records, called blocks.";
    if (msg.includes("data science")) return "Data science is an interdisciplinary field that uses scientific methods.";
    if (msg.includes("deep learning")) return "Deep learning is part of a broader family of machine learning methods.";
    if (msg.includes("machine learning")) return "Machine learning is a field of inquiry devoted to understanding and building methods that 'learn'.";
    if (msg.includes("ruby on rails")) return "Ruby on Rails is a server-side web application framework.";
    if (msg.includes("laravel")) return "Laravel is a free, open-source PHP web framework.";
    if (msg.includes("spring")) return "The Spring Framework is an application framework and inversion of control container.";
    if (msg.includes("flask")) return "Flask is a micro web framework written in Python.";
    if (msg.includes("django")) return "Django is a high-level Python web framework.";
    if (msg.includes("node")) return "Node.js is an open-source, cross-platform, back-end JavaScript runtime.";
    if (msg.includes("vue")) return "Vue.js is an open-source model-view-front-end JavaScript framework.";
    if (msg.includes("angular")) return "Angular is a TypeScript-based free and open-source web application framework.";
    if (msg.includes("react")) return "React is a free and open-source front-end JavaScript library.";
    if (msg.includes("gcp")) return "Google Cloud Platform is a suite of cloud computing services.";
    if (msg.includes("azure")) return "Microsoft Azure is a cloud computing service operated by Microsoft.";
    if (msg.includes("aws")) return "AWS is a comprehensive, evolving cloud computing platform.";
    if (msg.includes("kubernetes")) return "Kubernetes is an open-source container-orchestration system.";
    if (msg.includes("docker")) return "Docker is a set of platform as a service products.";
    if (msg.includes("github")) return "GitHub is a provider of Internet hosting for software development.";
    if (msg.includes("git")) return "Git is a free and open source distributed version control system.";
    if (msg.includes("mac")) return "macOS is the primary operating system for Apple's Mac computers.";
    if (msg.includes("windows")) return "Windows is a group of several proprietary graphical operating system families.";
    if (msg.includes("linux")) return "Linux is a family of open-source Unix-like operating systems.";
    if (msg.includes("sql")) return "SQL is used to communicate with a database.";
    if (msg.includes("typescript")) return "TypeScript is JavaScript with syntax for types.";
    if (msg.includes("rust")) return "Rust is a language empowering everyone to build reliable software.";
    if (msg.includes("go")) return "Go is an open source programming language supported by Google.";
    if (msg.includes("swift")) return "Swift is a powerful and intuitive programming language for iOS.";
    if (msg.includes("php")) return "PHP is a popular general-purpose scripting language.";
    if (msg.includes("ruby")) return "Ruby is a dynamic, open source programming language.";
    if (msg.includes("c#")) return "C# is developed by Microsoft for .NET.";
    if (msg.includes("c++")) return "C++ is an extension of C with object-oriented features.";
    if (msg.includes("java")) return "Java is an object-oriented programming language.";

    const replies = [
        "Interesting 🤔",
        "Tell me more.",
        "Nice 👍",
        "Got it.",
        "Okay!",
        "Hmm...",
        "I understand.",
        "Cool 😎",
        "Great question!",
        "Let’s explore that."
    ];

    return replies[Math.floor(Math.random() * replies.length)];
}

// ==========================
// SEND MESSAGE (FIXED)
// ==========================
function sendMessage() {

    const text = messageInput.value.trim();
    if (!text) return;

    if (!chats[currentChat]) {
        chats[currentChat] = [];
    }

    // USER MESSAGE
    addMessage(text, "user");

    chats[currentChat].push({
        text: text,
        sender: "user"
    });

    save();

    messageInput.value = "";

    // BOT TYPING
    typing.style.display = "block";

    setTimeout(() => {

        typing.style.display = "none";

        const reply = getBotReply(text);

        addMessage(reply, "bot");

        chats[currentChat].push({
            text: reply,
            sender: "bot"
        });

        save();

    }, 700);
}

// ==========================
// ENTER KEY SEND
// ==========================
messageInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// ==========================
// LOAD CHAT
// ==========================
function loadChat(name) {

    currentChat = name;

    chatBox.innerHTML = "";

    if (!chats[name]) chats[name] = [];

    chats[name].forEach(m => {
        addMessage(m.text, m.sender);
    });

    save();
    renderChats();
}

// ==========================
// RENDER SIDEBAR CHATS
// ==========================
function renderChats() {

    historyContainer.innerHTML = "";

    Object.keys(chats).forEach(name => {

        const div = document.createElement("div");
        div.className = "chat-item";

        if (name === currentChat) {
            div.classList.add("active");
        }

        div.innerHTML = `<i class="fa-regular fa-message"></i> ${name}`;

        div.onclick = () => {
            loadChat(name);
        };

        historyContainer.appendChild(div);
    });
}

// ==========================
// NEW CHAT
// ==========================
newChatBtn.onclick = () => {

    const name = "Chat " + (Object.keys(chats).length + 1);

    currentChat = name;

    chats[name] = [];

    save();

    chatBox.innerHTML = "";

    renderChats();
};

// ==========================
// SEARCH CHAT
// ==========================
searchInput.addEventListener("input", () => {

    const value = searchInput.value.toLowerCase();

    document.querySelectorAll(".chat-item").forEach(item => {

        item.style.display =
            item.innerText.toLowerCase().includes(value)
                ? "flex"
                : "none";
    });
});

// ==========================
// CLEAR CHAT (GLOBAL FUNCTION)
// ==========================
function clearChat() {

    chats[currentChat] = [];

    save();

    chatBox.innerHTML = "";
}

// ==========================
// INIT
// ==========================
renderChats();
loadChat(currentChat);
