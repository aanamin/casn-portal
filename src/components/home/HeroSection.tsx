import { Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {
    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();

    function handleSearch() {
        navigate(
            `/instansi?q=${encodeURIComponent(keyword)}`
        );
    }

    return (
        <section className="bg-slate-900 px-6 py-20 text-white">
            <div className="mx-auto max-w-7xl">
                <span className="rounded-full bg-blue-500/20 px-4 py-2 text-sm text-blue-300">
                    Portal Informasi CPNS 2026
                </span>

                <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
                    Temukan Formasi CPNS yang Sesuai dengan
                    Kualifikasi Kamu
                </h1>

                <p className="mt-5 max-w-2xl text-slate-300">
                    Jelajahi formasi dari berbagai instansi,
                    temukan jabatan, pendidikan, dan lokasi
                    penempatan yang sesuai.
                </p>

                <div className="mt-8 flex max-w-2xl flex-col gap-3 rounded-xl bg-white p-2 sm:flex-row">
                    <input
                        value={keyword}
                        onChange={(event) =>
                            setKeyword(event.target.value)
                        }
                        onKeyDown={(event) => {
                            if (event.key === "Enter") {
                                handleSearch();
                            }
                        }}
                        placeholder="Cari instansi atau nama jabatan..."
                        className="min-w-0 flex-1 px-4 py-3 text-sm text-slate-900 outline-none"
                    />

                    <button
                        onClick={handleSearch}
                        className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
                    >
                        <Search size={18} />
                        Cari Formasi
                    </button>
                </div>
            </div>
        </section>
    );
}