// Student: sample solution, class 3DHIF

import "./style.css";
import farmData from "./data/treeFarm.json";
import { getElement } from "./dom.ts";
import { formatPrice } from "./format.ts";
import { filterTrees } from "./treeFilter.ts";
import type { Tree, TreeFarm } from "./types.ts";

// tsc checks that the JSON file matches the interface TreeFarm.
const farm: TreeFarm = farmData;

/** The trees in "My reservation". This array is the state of the app. */
const reservation: Tree[] = [];

const speciesFilter = getElement("#speciesFilter", HTMLSelectElement);
const treeList = getElement("#treeList", HTMLUListElement);

const farmName = getElement("#farmName", HTMLHeadingElement);
const farmInfo = getElement("#farmInfo", HTMLParagraphElement);
const emptyReservation = getElement("#emptyReservation", HTMLParagraphElement);
const reservationList = getElement("#reservationList", HTMLUListElement);

farmName.textContent = farm.farm;
farmInfo.textContent = `${farm.village}, season ${farm.season}`;

/** Creates a span with a CSS class and a text. */
function createSpan(className: string, text: string): HTMLSpanElement {
    const span = document.createElement("span");
    span.classList.add(className);
    span.textContent = text;
    return span;
}

/** Creates the list item for one tree in #treeList. */
function createTreeItem(tree: Tree): HTMLLIElement {
    const item = document.createElement("li");
    item.classList.add("tree");
    item.classList.toggle("organic", tree.organic);
    item.append(
        createSpan("species", tree.species),
        createSpan("height", `${tree.heightCm} cm`),
        createSpan("price", formatPrice(tree.price)));
    if (tree.note !== undefined) {
        item.append(createSpan("note", tree.note));
    }

    const button = document.createElement("button");
    button.type = "button";
    if (reservation.includes(tree)) {
        button.textContent = "Reserved";
        button.disabled = true;
    } else {
        button.textContent = "Reserve";
    }
    button.addEventListener("click", () => {
        reservation.push(tree);
        renderTrees();
        renderReservation();
    });
    item.append(button);
    return item;
}

/** Builds the list #treeList from the farm data and the species filter. */
function renderTrees(): void {
    const visible = filterTrees(farm.trees, speciesFilter.value);
    // Remove the old items, otherwise every render would add the trees again.
    treeList.replaceChildren();
    for (const tree of visible) {
        treeList.append(createTreeItem(tree));
    }
}

/** Builds the list #reservationList from the array reservation. */
function renderReservation(): void {
    reservationList.replaceChildren();
    for (const tree of reservation) {
        const item = document.createElement("li");
        const text = document.createElement("span");
        text.textContent = `${tree.species}, ${tree.heightCm} cm - ${formatPrice(tree.price)}`;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Remove";
        button.addEventListener("click", () => {
            reservation.splice(reservation.indexOf(tree), 1);
            renderReservation();
            // The tree can be reserved again, so its button must change.
            renderTrees();
        });

        item.append(text, button);
        reservationList.append(item);
    }
    emptyReservation.hidden = reservation.length > 0;
}

speciesFilter.addEventListener("change", renderTrees);

renderTrees();
renderReservation();
