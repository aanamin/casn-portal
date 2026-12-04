import type { Formation } from "../types/formation";

export interface Institution {
    name: string;
    formations: Formation[];
    totalJabatan: number;
    totalKebutuhan: number;
}

export function groupByInstitution(
    formations: Formation[]
): Institution[] {
    const grouped = formations.reduce<Record<string, Formation[]>>(
        (result, formation) => {
            const institution = formation.instansi;

            if (!result[institution]) {
                result[institution] = [];
            }

            result[institution].push(formation);

            return result;
        },
        {}
    );

    return Object.entries(grouped)
        .map(([name, items]) => ({
            name,
            formations: items,
            totalJabatan: items.length,
            totalKebutuhan: items.reduce(
                (total, item) => total + Number(item.jumlah || 0),
                0
            ),
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
}