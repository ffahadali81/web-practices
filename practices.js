
const KEY = "my-tasks";

const countDone = tasks =>
    tasks.filter(t => t.done).length;


class EmptyTaskError extends Error {}


class Store {
    #tasks;

    constructor(tasks) {
        this.#tasks = tasks;
    }

    get tasks() {
        return this.#tasks;
    }

    add(title) {
        if (!title.trim()) {
            throw new EmptyTaskError("Task does not open");
        }

        this.#tasks = [
            ...this.#tasks,
            {
                id: Date.now(),
                title: title.trim(),
                done: false
            }
        ];
    }

    toggle(id) {
        this.#tasks = this.#tasks.map(t =>
            t.id === id ? { ...t, done: !t.done } : t
        );
    }

    remove(id) {
        this.#tasks = this.#tasks.filter(t => t.id !== id);
    }
}


function load() {
    try {
        return JSON.parse(localStorage.getItem(KEY)) ?? [];
    } catch {
        return [];
    }
}

function save() {
    try {
        localStorage.setItem(KEY, JSON.stringify(store.tasks));
    } catch {
        show("Is browser mein save nahi ho raha");
    }
}


const $ = selector => document.querySelector(selector);
const list = $("#list");


let timer;

function show(text) {
    $("#message").textContent = text;

    clearTimeout(timer);

    timer = setTimeout(() => {
        $("#message").textContent = "";
    }, 2500);
}


function render() {
    const fragment = document.createDocumentFragment();

    for (const { id, title, done } of store.tasks) {
        const row = $("#row").content.cloneNode(true);

        const li = row.querySelector("li");

        li.dataset.id = id;
        li.classList.toggle("done", done);

        li.querySelector("span").textContent = title;

        fragment.append(row);
    }

    list.replaceChildren(fragment);

    $("#count").textContent =
        `${countDone(store.tasks)} / ${store.tasks.length} mukammal`;
}


function update() {
    save();
    render();
}


function addTask(title) {
    try {
        store.add(title);
        update();
        return true;
    } catch (error) {
        if (!(error instanceof EmptyTaskError)) throw error;

        show(error.message);
        return false;
    }
}

$("#form").addEventListener("submit", event => {
    event.preventDefault();

    if (addTask($("#input").value)) {
        $("#input").value = "";
    }
});

list.addEventListener("click", event => {
    const li = event.target.closest("li");

    if (!li) return;

    const id = Number(li.dataset.id);

    if (event.target.matches("button")) {
        store.remove(id);
    } else if (event.target.matches("span")) {
        store.toggle(id);
    } else {
        return;
    }

    update();
});


$("#sample").addEventListener("click", () => {
    addTask("Learn JavaScript");
    show("Sample task add ho gaya");
});

$("#copy").addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(
            store.tasks.map(t => t.title).join("\n")
        );

        show("List copy ho gayi");
    } catch {
        show("Copy nahi ho saka");
    }
});

const store = new Store(load());

render();


console.assert(
    countDone([{ done: true }, { done: false }]) === 1,
    "countDone ghalat hai"
);
