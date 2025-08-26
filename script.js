
const url = "http://127.0.0.1:5500/browser-extensions-manager-ui-main/data.json";
let allThemes = [];
const getThemes = async () => {
    const res = await fetch(url);
    const themes = await res.json();
    allThemes = [];
    allThemes.push(...themes);
}

const extensionsContainer = document.querySelector("section.extensions-container");

const renderExtenstions = (extensions) => {
    extensionsContainer.innerHTML = null;
    for (let i = 0; i < extensions.length; i++) {
        const theme = extensions[i];
        
        const article = document.createElement("article");
        const desContainer = document.createElement("div");
        desContainer.className = "flex";

        const themeImg = document.createElement("img");
        themeImg.src = theme.logo;

        const descDiv = document.createElement("div");
        const h3 = document.createElement("h3");
        h3.innerHTML = theme.name;
        const descPar = document.createElement("p");
        descPar.innerHTML = theme.description;
        descDiv.append(h3, descPar);

        desContainer.append(themeImg, descDiv)

        const divFlex = document.createElement("div");
        divFlex.className = "flex";
        const removeBtn = document.createElement("button");
        removeBtn.innerHTML = "Remove";
        removeBtn.className = "remove-btn";
        removeBtn.id = theme.name.toLowerCase();

        const switchSpan = document.createElement("span");
        switchSpan.className = "state-switch " + (theme.isActive ? "active" : "");
        console.log(switchSpan.className);

        const switchSubSpan = document.createElement("span");
        switchSpan.appendChild(switchSubSpan);

        divFlex.append(removeBtn, switchSpan);

        article.append(desContainer, divFlex);

        extensionsContainer.appendChild(article)
    }
}
const displayThemes = async (filter) => {
    // await getThemes();
    extensionsContainer.innerHTML = null;

    let displayThemes = [];
    if (filter === "all") {
        displayThemes = allThemes;

    } else if (filter === "active") {
        displayThemes = allThemes.filter(theme => theme.isActive)
    } else {
        displayThemes = allThemes.filter(theme => !theme.isActive)
    }

    renderExtenstions(displayThemes)
}

getThemes().then(() => {
    displayThemes("all");
})


const allBtn = document.getElementById("all");
const activeBtn = document.getElementById("active");
const inactiveBtn = document.getElementById("inactive");

allBtn.onclick = () => {
    displayThemes("all");
}

activeBtn.onclick = () => {
    displayThemes("active");
}
inactiveBtn.onclick = () => {
    displayThemes("inactive");
}

window.onclick = (event) => {
    if (event.target.className === "remove-btn") {
        const extName = event.target.id;
        const otherExtensions = allThemes.filter(theme => theme.name.toLowerCase() !== extName);
        allThemes = otherExtensions;

        renderExtenstions(otherExtensions)
    }

    const target = event.target;
    if (target.matches(".state-switch") || target.matches(".state-switch span")) {
        let extName = "";
        let active = false;
        if (target.className.includes("state-switch")) {
            extName = target.previousElementSibling.id;
            active = target.className.includes("active");
        } else {
            extName = target.parentElement.previousElementSibling.id;
            active = target.parentElement.className.includes("active");
        }

        const extension = allThemes.find(theme => theme.name.toLowerCase() === extName);
        const extensionIndex = allThemes.findIndex(theme => theme.name.toLowerCase() === extName);
        extension.isActive = !active;
        allThemes[extensionIndex] = extension;

        renderExtenstions(allThemes)
    }

    const logo = document.getElementById("logo");
    if (target.id === "theme-icon") {
        if (document.documentElement.getAttribute("theme") === "light") {
            document.documentElement.setAttribute("theme", "dark");
            target.setAttribute("src", "assets/images/icon-sun.svg");
            logo.setAttribute("src", "assets/images/logo-dark-theme.svg");
        } else {
            document.documentElement.setAttribute("theme", "light");
            target.setAttribute("src", "assets/images/icon-moon.svg");
            logo.setAttribute("src", "assets/images/logo.svg");
        }
    }
}