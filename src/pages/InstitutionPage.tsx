
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    Building2,
    Users,
    BriefcaseBusiness,
    ChevronLeft,
    ChevronRight,
    ArrowUpDown,
    X,
    ArrowRight,
    Landmark,
} from "lucide-react";

import { useFormations } from "../hooks/useFormations";

function createSlug(name: string) {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

const PAGE_SIZE_OPTIONS = [12, 24, 48];

export default function InstitutionPage() {
    const {
        data: formations = [],
        isLoading,
        isError,
        error,
    } = useFormations();

    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("name");
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(12);

    // Mengelompokkan formasi berdasarkan instansi
    const institutions = useMemo(() => {
        const grouped = new Map<
            string,
            {
                name: string;
                totalFormations: number;
                totalNeeds: number;
            }
        >();

        formations.forEach((formation) => {
            const name = formation.instansi?.trim();

            if (!name) return;

            const current = grouped.get(name) ?? {
                name,
                totalFormations: 0,
                totalNeeds: 0,
            };

            current.totalFormations += 1;
            current.totalNeeds += Number(formation.jumlah) || 0;

            grouped.set(name, current);
        });

        return Array.from(grouped.values());
    }, [formations]);

    // Statistik keseluruhan
    const statistics = useMemo(() => {
        return {
            totalInstitutions: institutions.length,
            totalFormations: institutions.reduce(
                (total, item) => total + item.totalFormations,
                0
            ),
            totalNeeds: institutions.reduce(
                (total, item) => total + item.totalNeeds,
                0
            ),
        };
    }, [institutions]);

    // Search dan sorting
    const filteredInstitutions = useMemo(() => {
        let result = institutions;

        const keyword = search.trim().toLowerCase();

        if (keyword) {
            result = result.filter((institution) =>
                institution.name.toLowerCase().includes(keyword)
            );
        }

        result = [...result];

        if (sortBy === "name") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortBy === "highest") {
            result.sort((a, b) => b.totalNeeds - a.totalNeeds);
        } else if (sortBy === "lowest") {
            result.sort((a, b) => a.totalNeeds - b.totalNeeds);
        }

        return result;
    }, [institutions, search, sortBy]);

    // Pagination
    const totalItems = filteredInstitutions.length;
    const totalPages = Math.ceil(totalItems / pageSize);

    const safeCurrentPage = Math.min(
        currentPage,
        Math.max(totalPages, 1)
    );

    const paginatedInstitutions = useMemo(() => {
        const startIndex = (safeCurrentPage - 1) * pageSize;

        return filteredInstitutions.slice(
            startIndex,
            startIndex + pageSize
        );
    }, [filteredInstitutions, safeCurrentPage, pageSize]);

    const startItem =
        totalItems === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1;

    const endItem = Math.min(
        safeCurrentPage * pageSize,
        totalItems
    );

    // Nomor halaman
    const visiblePages = useMemo(() => {
        const pages: (number | string)[] = [];

        if (totalPages <= 5) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else if (safeCurrentPage <= 3) {
            pages.push(1, 2, 3, 4, "...", totalPages);
        } else if (safeCurrentPage >= totalPages - 2) {
            pages.push(
                1,
                "...",
                totalPages - 3,
                totalPages - 2,
                totalPages - 1,
                totalPages
            );
        } else {
            pages.push(
                1,
                "...",
                safeCurrentPage - 1,
                safeCurrentPage,
                safeCurrentPage + 1,
                "...",
                totalPages
            );
        }

        return pages;
    }, [totalPages, safeCurrentPage]);

    const handleSearch = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleSort = (value: string) => {
        setSortBy(value);
        setCurrentPage(1);
    };

    const handlePageSize = (value: number) => {
        setPageSize(value);
        setCurrentPage(1);
    };

    const resetSearch = () => {
        setSearch("");
        setSortBy("name");
        setCurrentPage(1);
    };

    // Loading
    if (isLoading) {
        return (
            <main className="min-h-screen bg-slate-50">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
                    <div className="animate-pulse space-y-6">
                        <div className="h-8 w-64 rounded-lg bg-slate-200" />
                        <div className="h-4 w-96 max-w-full rounded bg-slate-200" />

                        <div className="grid gap-4 sm:grid-cols-3">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="h-28 rounded-2xl bg-slate-200"
                                />
                            ))}
                        </div>

                        <div className="h-14 rounded-xl bg-slate-200" />

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {[1, 2, 3, 4, 5, 6].map((item) => (
                                <div
                                    key={item}
                                    className="h-52 rounded-2xl bg-slate-200"
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    // Error
    if (isError) {
        return (
            <main className="min-h-screen bg-slate-50">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
                    <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
                            <Building2
                                size={26}
                                className="text-red-500"
                            />
                        </div>

                        <h2 className="mt-4 text-lg font-bold text-slate-900">
                            Gagal Memuat Data Instansi
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            {error instanceof Error
                                ? error.message
                                : "Terjadi kesalahan saat mengambil data instansi."}
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50">
            {/* Page Header */}
            <section className="relative overflow-hidden border-b border-slate-200 bg-white">
                <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-blue-50 blur-3xl" />
                <div className="absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-indigo-50 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
                    <div className="max-w-3xl">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                            <Landmark size={14} />
                            DIREKTORI INSTANSI CPNS
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            Temukan Instansi
                            <span className="block text-blue-600">
                                Pilihanmu
                            </span>
                        </h1>

                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
                            Jelajahi berbagai instansi pemerintah yang
                            menyediakan formasi CPNS. Temukan peluang
                            berdasarkan jumlah formasi dan kebutuhan
                            masing-masing instansi.
                        </p>
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
                {/* Statistics */}
                <section className="relative z-10 -mt-6">
                    <div className="grid gap-4 sm:grid-cols-3">
                        {/* Total Instansi */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
                                    <Building2
                                        size={21}
                                        className="text-blue-600"
                                    />
                                </div>

                                <span className="text-xs font-medium text-slate-400">
                                    INSTANSI
                                </span>
                            </div>

                            <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                                {statistics.totalInstitutions.toLocaleString(
                                    "id-ID"
                                )}
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                Total instansi tersedia
                            </p>
                        </div>

                        {/* Total Formasi */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50">
                                    <BriefcaseBusiness
                                        size={21}
                                        className="text-indigo-600"
                                    />
                                </div>

                                <span className="text-xs font-medium text-slate-400">
                                    FORMASI
                                </span>
                            </div>

                            <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                                {statistics.totalFormations.toLocaleString(
                                    "id-ID"
                                )}
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                Total jenis formasi
                            </p>
                        </div>

                        {/* Total Kebutuhan */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
                                    <Users
                                        size={21}
                                        className="text-emerald-600"
                                    />
                                </div>

                                <span className="text-xs font-medium text-slate-400">
                                    KEBUTUHAN
                                </span>
                            </div>

                            <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
                                {statistics.totalNeeds.toLocaleString(
                                    "id-ID"
                                )}
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                Total kebutuhan CPNS
                            </p>
                        </div>
                    </div>
                </section>

                {/* Institution Directory */}
                <section className="mt-12">
                    {/* Section Heading */}
                    <div className="mb-6">
                        <div className="mb-2 flex items-center gap-2">
                            <span className="h-1 w-8 rounded-full bg-blue-600" />
                            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                                Direktori
                            </span>
                        </div>

                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                            <div>
                                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                                    Daftar Instansi
                                </h2>

                                <p className="mt-2 text-sm text-slate-500">
                                    Pilih instansi untuk melihat seluruh
                                    formasi yang tersedia.
                                </p>
                            </div>

                            <p className="text-sm text-slate-500">
                                <span className="font-bold text-slate-900">
                                    {institutions.length.toLocaleString("id-ID")}
                                </span>{" "}
                                instansi tersedia
                            </p>
                        </div>
                    </div>

                    {/* Search and Sorting */}
                    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
                            {/* Search */}
                            <div>
                                <label
                                    htmlFor="institutionSearch"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Cari Instansi
                                </label>

                                <div className="relative">
                                    <Search
                                        size={18}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        id="institutionSearch"
                                        type="text"
                                        value={search}
                                        onChange={(event) =>
                                            handleSearch(event.target.value)
                                        }
                                        placeholder="Masukkan nama instansi..."
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-11 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    />

                                    {search && (
                                        <button
                                            type="button"
                                            onClick={() => handleSearch("")}
                                            aria-label="Hapus pencarian"
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                                        >
                                            <X size={17} />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Sorting */}
                            <div>
                                <label
                                    htmlFor="institutionSort"
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                >
                                    Urutkan Berdasarkan
                                </label>

                                <div className="relative">
                                    <ArrowUpDown
                                        size={17}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <select
                                        id="institutionSort"
                                        value={sortBy}
                                        onChange={(event) =>
                                            handleSort(event.target.value)
                                        }
                                        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    >
                                        <option value="name">
                                            Nama Instansi
                                        </option>

                                        <option value="highest">
                                            Kebutuhan Terbanyak
                                        </option>

                                        <option value="lowest">
                                            Kebutuhan Paling Sedikit
                                        </option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Result Summary */}
                    <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <h3 className="font-bold text-slate-900">
                                Hasil Pencarian
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                Ditemukan{" "}
                                <span className="font-semibold text-slate-800">
                                    {totalItems.toLocaleString("id-ID")}
                                </span>{" "}
                                instansi
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <label
                                htmlFor="pageSize"
                                className="whitespace-nowrap text-xs text-slate-500"
                            >
                                Tampilkan
                            </label>

                            <select
                                id="pageSize"
                                value={pageSize}
                                onChange={(event) =>
                                    handlePageSize(Number(event.target.value))
                                }
                                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                            >
                                {PAGE_SIZE_OPTIONS.map((size) => (
                                    <option key={size} value={size}>
                                        {size}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Institution Cards */}
                    {totalItems === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
                                <Building2
                                    size={26}
                                    className="text-slate-400"
                                />
                            </div>

                            <h3 className="mt-4 font-bold text-slate-800">
                                Instansi Tidak Ditemukan
                            </h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                                Tidak ada instansi yang sesuai dengan kata
                                kunci pencarianmu. Coba gunakan nama lain.
                            </p>

                            {search && (
                                <button
                                    type="button"
                                    onClick={resetSearch}
                                    className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    Reset Pencarian
                                </button>
                            )}
                        </div>
                    ) : (
                        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {paginatedInstitutions.map((institution) => (
                                <Link
                                    key={institution.name}
                                    to={`/instansi/${createSlug(
                                        institution.name
                                    )}`}
                                    className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                                >
                                    {/* Card Header */}
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 transition group-hover:bg-blue-100">
                                            <Building2
                                                size={21}
                                                className="text-blue-600"
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <span className="text-xs font-medium text-slate-400">
                                                INSTANSI PEMERINTAH
                                            </span>

                                            <h3 className="mt-1 line-clamp-2 min-h-12 text-base font-bold leading-snug text-slate-900 transition group-hover:text-blue-700">
                                                {institution.name}
                                            </h3>
                                        </div>
                                    </div>

                                    {/* Card Statistics */}
                                    <div className="mt-5 grid grid-cols-2 gap-3">
                                        <div className="rounded-xl bg-blue-50/80 p-3">
                                            <div className="flex items-center gap-1.5 text-blue-600">
                                                <BriefcaseBusiness size={14} />

                                                <span className="text-xs font-medium">
                                                    Formasi
                                                </span>
                                            </div>

                                            <p className="mt-2 text-xl font-bold text-slate-900">
                                                {institution.totalFormations.toLocaleString(
                                                    "id-ID"
                                                )}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-emerald-50/80 p-3">
                                            <div className="flex items-center gap-1.5 text-emerald-600">
                                                <Users size={14} />

                                                <span className="text-xs font-medium">
                                                    Kebutuhan
                                                </span>
                                            </div>

                                            <p className="mt-2 text-xl font-bold text-slate-900">
                                                {institution.totalNeeds.toLocaleString(
                                                    "id-ID"
                                                )}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Card Footer */}
                                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                                        <span className="text-sm font-semibold text-blue-600">
                                            Lihat detail instansi
                                        </span>

                                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition group-hover:translate-x-1 group-hover:bg-blue-600 group-hover:text-white">
                                            <ArrowRight size={16} />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {totalItems > 0 && (
                        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
                            <p className="text-center text-xs text-slate-500 sm:text-left">
                                Menampilkan{" "}
                                <strong className="text-slate-800">
                                    {startItem.toLocaleString("id-ID")} -{" "}
                                    {endItem.toLocaleString("id-ID")}
                                </strong>{" "}
                                dari{" "}
                                <strong className="text-slate-800">
                                    {totalItems.toLocaleString("id-ID")}
                                </strong>{" "}
                                instansi
                            </p>

                            {totalPages > 1 && (
                                <div className="flex flex-wrap items-center justify-center gap-1.5">
                                    <button
                                        type="button"
                                        disabled={safeCurrentPage <= 1}
                                        onClick={() =>
                                            setCurrentPage((previous) =>
                                                Math.max(previous - 1, 1)
                                            )
                                        }
                                        className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <ChevronLeft size={16} />
                                        <span className="hidden sm:inline">
                                            Sebelumnya
                                        </span>
                                    </button>

                                    {visiblePages.map((page, index) =>
                                        page === "..." ? (
                                            <span
                                                key={`ellipsis-${index}`}
                                                className="px-2 text-slate-400"
                                            >
                                                ...
                                            </span>
                                        ) : (
                                            <button
                                                key={page}
                                                type="button"
                                                onClick={() =>
                                                    setCurrentPage(page)
                                                }
                                                className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
                                                    safeCurrentPage === page
                                                        ? "bg-blue-600 text-white shadow-sm"
                                                        : "border border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                                                }`}
                                            >
                                                {page}
                                            </button>
                                        )
                                    )}

                                    <button
                                        type="button"
                                        disabled={
                                            safeCurrentPage >= totalPages
                                        }
                                        onClick={() =>
                                            setCurrentPage((previous) =>
                                                Math.min(
                                                    previous + 1,
                                                    totalPages
                                                )
                                            )
                                        }
                                        className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <span className="hidden sm:inline">
                                            Selanjutnya
                                        </span>
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
