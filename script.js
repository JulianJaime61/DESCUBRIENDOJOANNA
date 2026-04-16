const stage = document.getElementById("stage");

function transition(next) {
    stage.classList.add("fade-out");
    setTimeout(() => {
        stage.classList.remove("fade-out");
        next();
    }, 600);
}

function addLineAnimation() {
    const line = document.querySelector(".line");
    setTimeout(() => {
        line.classList.add("animate");
    }, 400);
}

function state1() {
    stage.innerHTML = `
        <p class="fade-item">A veces no es intensidad.</p>
        <p class="fade-item fade-delay-1">Es frecuencia.</p>
        <div class="line"></div>
        <button id="next" class="fade-item fade-delay-2">Continuar</button>
    `;

    addLineAnimation();

    document.getElementById("next")
        .addEventListener("click", () => transition(state2));
}

function state2() {
    stage.innerHTML = `
        <p class="fade-item">Dos personas pueden no conocerse…</p>
        <p class="fade-item fade-delay-1">pero reconocerse.</p>
        <div class="line"></div>
        <button id="next" class="fade-item fade-delay-2">Seguir</button>
    `;

    addLineAnimation();

    document.getElementById("next")
        .addEventListener("click", () => transition(state3));
}

function state3() {
    stage.innerHTML = `
        <p class="fade-item">¿Crees que las conexiones</p>
        <p class="fade-item fade-delay-1">se construyen o se reconocen?</p>
        <div class="line"></div>
        <button class="option fade-item fade-delay-2" data-type="construyen">Se construyen</button>
        <button class="option fade-item fade-delay-3" data-type="reconocen">Se reconocen</button>
    `;

    addLineAnimation();

    document.querySelectorAll(".option")
        .forEach(btn => {
            btn.addEventListener("click", e => {
                transition(() => state4(e.target.dataset.type));
            });
        });
}

function state4(type) {

    let messageHTML = "";

    if (type === "construyen") {
        messageHTML = `
            <p class="fade-item">Entonces empiezan con intención.</p>
        `;
    } else {
        messageHTML = `
            <p class="fade-item">Entonces empiezan con percepción.</p>
        `;
    }

    stage.innerHTML = `
        ${messageHTML}
        <p class="fade-item fade-delay-1">En cualquier caso…</p>
        <p class="fade-item fade-delay-2">requieren constancia.</p>
        <div class="line"></div>
        <button id="final" class="fade-item fade-delay-3">Empecemos con intención.</button>
    `;

    addLineAnimation();

    document.getElementById("final")
        .addEventListener("click", () => {
            window.location.href = "https://ig.me/m/julianj.80";
        });
}

state1();