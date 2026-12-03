import type { Tree } from "./types.ts";

/**
 * Returns the trees that are not sold and have the given species.
 * @param species "all" or the name of a species, e.g. "Blue spruce".
 */
export function filterTrees(trees: Tree[], species: string): Tree[] {
    const result: Tree[] = [];
    for (const tree of trees) {
        if (tree.sold) {
            continue;
        }
        if (species !== "all" && tree.species !== species) {
            continue;
        }
        result.push(tree);
    }
    return result;
}
