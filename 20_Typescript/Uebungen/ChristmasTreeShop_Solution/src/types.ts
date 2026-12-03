/** A Christmas tree that the farm sells. */
export interface Tree {
    id: number;
    species: string;
    heightCm: number;
    price: number;
    organic: boolean;
    sold: boolean;
    /** Only some trees have a note, e.g. "Double top". */
    note?: string;
}

/** The farm with all its trees, as stored in data/treeFarm.json. */
export interface TreeFarm {
    farm: string;
    village: string;
    season: number;
    trees: Tree[];
}
