import type { FormationApiResponse } from "../types/formation";

const API_URL = import.meta.env.VITE_CASN_API_URL;

export async function getFormations(): Promise<FormationApiResponse> {
    if (!API_URL) {
        throw new Error("API URL belum dikonfigurasi");
    }

     const response = await fetch(`${API_URL}/formations`);

    if (!response.ok) {
        throw new Error(
            `HTTP Error: ${response.status} ${response.statusText}`
        );
    }

    const result: FormationApiResponse = await response.json();

    if (result.error) {
        throw new Error(result.message || "Gagal mengambil data");
    }

    return result;
}