import { Link } from "react-router-dom";
import type { Institution } from "../../utils/grouping";
import InstitutionCard from "../institution/InstitutionCard";

interface Props {
    institutions: Institution[];
}

export default function InstitutionPreview({ institutions }: Props) {
    return (
        <section className="py-12">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                        Instansi Pembuka Formasi
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Jelajahi instansi yang membuka penerimaan CPNS.
                    </p>
                </div>

                <Link
                    to="/instansi"
                    className="text-sm font-semibold text-blue-600"
                >
                    Lihat Semua
                </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {institutions.slice(0, 6).map((institution) => (
                    <InstitutionCard
                        key={institution.name}
                        institution={institution}
                    />
                ))}
            </div>
        </section>
    );
}