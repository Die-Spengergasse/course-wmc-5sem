// Student: (first name) (last name), class 3DHIF

import "./style.css";
import farmData from "./data/treeFarm.json";
import { getElement } from "./dom.ts";
import { formatPrice } from "./format.ts";
import type { Tree, TreeFarm } from "./types.ts";

// tsc checks that the JSON file matches the interface TreeFarm.
const farm: TreeFarm = farmData;

/** The trees in "My reservation". This array is the state of the app. */
const reservation: Tree[] = [];

const speciesFilter = getElement("#speciesFilter", HTMLSelectElement);
const treeList = getElement("#treeList", HTMLUListElement);

// TODO Part 2: Show the name of the farm and the info line.

/** Builds the list #treeList from the farm data and the species filter. */
function renderTrees(): void {
    // TODO Part 3
}

/** Builds the list #reservationList from the array reservation. */
function renderReservation(): void {
    // TODO Part 5
}

// TODO Part 4: Register the event listener of the species filter.

renderTrees();
renderReservation();
