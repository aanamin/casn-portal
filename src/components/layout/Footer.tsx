export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-7xl px-6 py-8">
                <h3 className="font-bold text-blue-700">
                    CASN Portal
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                    Portal informasi formasi CPNS untuk membantu
                    pencarian informasi rekrutmen ASN.
                </p>

                <p className="mt-6 text-xs text-slate-400">
                    Data bersumber dari API BKN. Portal ini bukan
                    situs resmi BKN atau SSCASN.
                </p>
            </div>
        </footer>
    );
}