import { ArrowRight, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import type { Institution } from "../../utils/grouping";
import { formatNumber } from "../../utils/formatting";
import { createSlug } from "../../utils/formatting";

interface Props {
    institution: Institution;
}

export default function InstitutionCard({ institution }: Props) {
    return (
        <Link
            to={`/instansi/${createSlug(institution.name)}`}
            className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
        >
            <div className="flex items-start justify-between">
                <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                    <Building2 size={22} />
                </div>

                <ArrowRight
                    size={20}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                />
            </div>

            <h3 className="mt-5 font-semibold text-slate-900">
                {institution.name}
            </h3>

            <div className="mt-4 flex gap-5 text-sm text-slate-500">
                <span>
                    {formatNumber(institution.totalJabatan)} jabatan
                </span>

                <span>
                    {formatNumber(institution.totalKebutuhan)} kebutuhan
                </span>
            </div>
        </Link>
    );
}