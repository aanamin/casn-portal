import { Building2, BriefcaseBusiness, Users } from "lucide-react";
import type { Institution } from "../../utils/grouping";
import { formatNumber } from "../../utils/formatting";

interface Props {
    institutions: Institution[];
}

export default function Statistics({ institutions }: Props) {
    const totalJabatan = institutions.reduce(
        (total, item) => total + item.totalJabatan,
        0
    );

    const totalKebutuhan = institutions.reduce(
        (total, item) => total + item.totalKebutuhan,
        0
    );

    const statistics = [
        {
            label: "Total Instansi",
            value: institutions.length,
            icon: Building2,
        },
        {
            label: "Total Jabatan",
            value: totalJabatan,
            icon: BriefcaseBusiness,
        },
        {
            label: "Total Kebutuhan",
            value: totalKebutuhan,
            icon: Users,
        },
    ];

    return (
        <div className="grid gap-4 sm:grid-cols-3">
            {statistics.map((item) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.label}
                        className="rounded-xl border border-slate-200 bg-white p-5"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-slate-500">
                                {item.label}
                            </p>

                            <Icon className="text-blue-600" size={22} />
                        </div>

                        <p className="mt-3 text-2xl font-bold text-slate-900">
                            {formatNumber(item.value)}
                        </p>
                    </div>
                );
            })}
        </div>
    );
}