import { useQuery } from "@tanstack/react-query";
import { getFormations } from "../services/formationService";

export function useFormations() {
    return useQuery({
        queryKey: ["formations", "cpns"],
        queryFn: getFormations,

        select: (response) =>
            response.data.filter(
                (item) =>
                    item.jenis_pengadaan?.toUpperCase() === "CPNS"
            ),

        staleTime: 5 * 60 * 1000,
        retry: 1,
    });
}