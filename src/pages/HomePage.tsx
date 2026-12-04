
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    X,
    SlidersHorizontal,
    ArrowUpDown,
    ChevronLeft,
    ChevronRight,
    Building2,
    MapPin,
    GraduationCap,
    BriefcaseBusiness,
    Users,
    RotateCcw,
} from "lucide-react";

import { useFormations } from "../hooks/useFormations";
import type { Formation } from "../types/formation";
import { groupByInstitution } from "../utils/grouping";

import HeroSection from "../components/home/HeroSection";
import Statistics from "../components/home/Statistics";
import InstitutionPreview from "../components/home/InstitutionPreview";
import Loading from "../components/ui/Loading";

function createSlug(name: string) {
    return name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

function getText(value: unknown): string {
    if (Array.isArray(value)) {
        return value.map((item) => getText(item)).join(" ");
    }

    if (value === null || value === undefined) {
        return "";
    }

    return String(value);
}

function getEducationItems(formation: Formation): string[] {
    const values = [
        getText(formation.nama_pendidikan),
        getText(formation.group_pendidikan),
    ];

    return Array.from(
        new Set(
            values
                .flatMap((value) => value.split("|"))
                .map((item) => item.trim())
                .filter(Boolean)
        )
    );
}

function formatCurrency(value: number | null | undefined) {
    return `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
}

export default function HomePage() {
    const { data, isLoading, isError, error } = useFormations();

    // Filter states
    const [selectedInstitutions, setSelectedInstitutions] = useState<string[]>([]);
    const [institutionSearch, setInstitutionSearch] = useState("");
    const [showInstitutionOptions, setShowInstitutionOptions] = useState(false);

    const [search, setSearch] = useState("");
    const [education, setEducation] = useState("");
    const [location, setLocation] = useState("");
    const [formationType, setFormationType] = useState("");
    const [sortBy, setSortBy] = useState("default");

    // Debounce states
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [debouncedEducation, setDebouncedEducation] = useState("");
    const [debouncedLocation, setDebouncedLocation] = useState("");
    const [debouncedFormationType, setDebouncedFormationType] = useState("");

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);

    // Mobile filter
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    const formations = data ?? [];

    // Debounce pencarian
    useEffect(() => {
        const timer = window.setTimeout(() => {
            setDebouncedSearch(search.trim().toLowerCase());
            setDebouncedEducation(education.trim().toLowerCase());
            setDebouncedLocation(location.trim().toLowerCase());
            setDebouncedFormationType(formationType.trim().toLowerCase());
        }, 300);

        return () => window.clearTimeout(timer);
    }, [search, education, location, formationType]);

    // Statistik seluruh data
    const institutions = useMemo(
        () => groupByInstitution(formations),
        [formations]
    );

    // Daftar instansi unik
    const institutionOptions = useMemo(() => {
        return Array.from(
            new Set(
                formations
                    .map((formation) => formation.instansi?.trim())
                    .filter((name): name is string => Boolean(name))
            )
        ).sort((a, b) => a.localeCompare(b));
    }, [formations]);

    // Autocomplete instansi
    const filteredInstitutionOptions = useMemo(() => {
        const keyword = institutionSearch.toLowerCase().trim();

        return institutionOptions
            .filter(
                (name) =>
                    !selectedInstitutions.includes(name) &&
                    name.toLowerCase().includes(keyword)
            )
            .slice(0, 10);
    }, [
        institutionOptions,
        institutionSearch,
        selectedInstitutions,
    ]);

    const addInstitution = (name: string) => {
        setSelectedInstitutions((previous) =>
            previous.includes(name) ? previous : [...previous, name]
        );

        setInstitutionSearch("");
        setShowInstitutionOptions(false);
    };

    const removeInstitution = (name: string) => {
        setSelectedInstitutions((previous) =>
            previous.filter((item) => item !== name)
        );
    };

    // Reset halaman ketika filter berubah
    useEffect(() => {
        setCurrentPage(1);
    }, [
        selectedInstitutions,
        debouncedSearch,
        debouncedEducation,
        debouncedLocation,
        debouncedFormationType,
        sortBy,
        pageSize,
    ]);

    // Filtering dan sorting
    const filteredFormations = useMemo(() => {
        let result = formations;

        if (selectedInstitutions.length > 0) {
            const selectedSet = new Set(selectedInstitutions);

            result = result.filter((formation) =>
                selectedSet.has(formation.instansi)
            );
        }

        if (debouncedSearch) {
            result = result.filter((formation) => {
                const searchableText = [
                    formation.nama_jabatan,
                    formation.group_pendidikan,
                    formation.nama_pendidikan,
                    formation.lokasi_formasi,
                    formation.jenis_formasi,
                    formation.instansi,
                    formation.jobdesc,
                ]
                    .map((value) => getText(value).toLowerCase())
                    .join(" ");

                return searchableText.includes(debouncedSearch);
            });
        }

        if (debouncedEducation) {
            result = result.filter((formation) =>
                getEducationItems(formation).some((item) =>
                    item.toLowerCase().includes(debouncedEducation)
                )
            );
        }

        if (debouncedLocation) {
            result = result.filter((formation) =>
                getText(formation.lokasi_formasi)
                    .toLowerCase()
                    .includes(debouncedLocation)
            );
        }

        if (debouncedFormationType) {
            result = result.filter((formation) =>
                getText(formation.jenis_formasi)
                    .toLowerCase()
                    .includes(debouncedFormationType)
            );
        }

        if (sortBy === "highest") {
            result = [...result].sort(
                (a, b) =>
                    Number(b.jumlah || 0) - Number(a.jumlah || 0)
            );
        } else if (sortBy === "lowest") {
            result = [...result].sort(
                (a, b) =>
                    Number(a.jumlah || 0) - Number(b.jumlah || 0)
            );
        }

        return result;
    }, [
        formations,
        selectedInstitutions,
        debouncedSearch,
        debouncedEducation,
        debouncedLocation,
        debouncedFormationType,
        sortBy,
    ]);

    // Pagination
    const totalItems = filteredFormations.length;
    const totalPages = Math.ceil(totalItems / pageSize);

    const safeCurrentPage = Math.min(
        currentPage,
        Math.max(totalPages, 1)
    );

    const paginatedFormations = useMemo(() => {
        const startIndex = (safeCurrentPage - 1) * pageSize;

        return filteredFormations.slice(
            startIndex,
            startIndex + pageSize
        );
    }, [filteredFormations, safeCurrentPage, pageSize]);

    const startItem =
        totalItems === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1;

    const endItem = Math.min(
        safeCurrentPage * pageSize,
        totalItems
    );

    // Nomor halaman yang ditampilkan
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

    // Reset semua filter
    const resetFilters = () => {
        setSelectedInstitutions([]);
        setInstitutionSearch("");
        setSearch("");
        setEducation("");
        setLocation("");
        setFormationType("");
        setSortBy("default");
        setShowInstitutionOptions(false);
        setCurrentPage(1);
    };

    const hasActiveFilters =
        selectedInstitutions.length > 0 ||
        search !== "" ||
        education !== "" ||
        location !== "" ||
        formationType !== "" ||
        sortBy !== "default";

    // Panel filter
    const renderFilters = () => (
        <div className="space-y-6">
            {/* Instansi */}
            <div className="relative">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Pilih Instansi
                </label>

                <div
                    className="min-h-11 rounded-xl border border-slate-200 bg-white p-2 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100"
                    onClick={() => setShowInstitutionOptions(true)}
                >
                    <div className="flex flex-wrap items-center gap-2">
                        {selectedInstitutions.map((name) => (
                            <span
                                key={name}
                                className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-blue-50 px-2 py-1.5 text-xs font-medium text-blue-700"
                            >
                                <span className="max-w-40 truncate">
                                    {name}
                                </span>

                                <button
                                    type="button"
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        removeInstitution(name);
                                    }}
                                    className="hover:text-red-600"
                                    aria-label={`Hapus ${name}`}
                                >
                                    <X size={13} />
                                </button>
                            </span>
                        ))}

                        <input
                            type="text"
                            value={institutionSearch}
                            onFocus={() => setShowInstitutionOptions(true)}
                            onChange={(event) => {
                                setInstitutionSearch(event.target.value);
                                setShowInstitutionOptions(true);
                            }}
                            onKeyDown={(event) => {
                                if (
                                    event.key === "Enter" &&
                                    filteredInstitutionOptions.length > 0
                                ) {
                                    event.preventDefault();
                                    addInstitution(filteredInstitutionOptions[0]);
                                }

                                if (event.key === "Escape") {
                                    setShowInstitutionOptions(false);
                                }
                            }}
                            placeholder="Cari instansi..."
                            className="min-w-24 flex-1 border-0 bg-transparent px-2 py-1 text-sm outline-none"
                        />
                    </div>
                </div>

                {showInstitutionOptions &&
                    institutionSearch.trim() !== "" && (
                        <div className="absolute z-30 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
                            {filteredInstitutionOptions.length > 0 ? (
                                filteredInstitutionOptions.map((name) => (
                                    <button
                                        key={name}
                                        type="button"
                                        onClick={() => addInstitution(name)}
                                        className="block w-full border-b border-slate-100 px-4 py-3 text-left text-sm text-slate-700 last:border-0 hover:bg-blue-50"
                                    >
                                        {name}
                                    </button>
                                ))
                            ) : (
                                <p className="px-4 py-3 text-sm text-slate-500">
                                    Instansi tidak ditemukan.
                                </p>
                            )}
                        </div>
                    )}

                <p className="mt-2 text-xs text-slate-400">
                    Kamu bisa memilih lebih dari satu instansi.
                </p>
            </div>

            {/* Pendidikan */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Pendidikan / Jurusan
                </label>

                <div className="relative">
                    <GraduationCap
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        value={education}
                        onChange={(event) => setEducation(event.target.value)}
                        placeholder="Contoh: S-1 Sistem Informasi"
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>
            </div>

            {/* Lokasi */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Lokasi Formasi
                </label>

                <div className="relative">
                    <MapPin
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        value={location}
                        onChange={(event) => setLocation(event.target.value)}
                        placeholder="Contoh: Jakarta"
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>
            </div>

            {/* Jenis Formasi */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Jenis Formasi
                </label>

                <div className="relative">
                    <BriefcaseBusiness
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        value={formationType}
                        onChange={(event) =>
                            setFormationType(event.target.value)
                        }
                        placeholder="Contoh: Umum"
                        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>
            </div>

            {/* Sorting */}
            <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Urutkan Kebutuhan
                </label>

                <div className="relative">
                    <ArrowUpDown
                        size={17}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <select
                        value={sortBy}
                        onChange={(event) => setSortBy(event.target.value)}
                        className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-500"
                    >
                        <option value="default">Urutan Default</option>
                        <option value="highest">Kebutuhan Terbanyak</option>
                        <option value="lowest">Kebutuhan Paling Sedikit</option>
                    </select>
                </div>
            </div>

            {/* Tombol reset */}
            {hasActiveFilters && (
                <button
                    type="button"
                    onClick={resetFilters}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                    <RotateCcw size={15} />
                    Reset Semua Filter
                </button>
            )}
        </div>
    );

    if (isLoading) {
        return <Loading />;
    }

    if (isError) {
        return (
            <div className="mx-auto max-w-7xl px-6 py-16">
                <h2 className="font-bold text-red-600">
                    Gagal memuat data formasi
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    {error instanceof Error
                        ? error.message
                        : "Terjadi kesalahan saat mengambil data."}
                </p>
            </div>
        );
    }

    return (
        <>
            <HeroSection />

            <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
                {/* Statistik */}
                <div className="relative z-10 -mt-8">
                    <Statistics institutions={institutions} />
                </div>

                {/* Pencarian Formasi */}
                <section className="mt-14" id="pencarian-formasi">
                    <div className="mb-8">
                        <div className="mb-2 flex items-center gap-2">
                            <span className="h-1 w-8 rounded-full bg-blue-600" />
                            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                                Temukan Peluangmu
                            </span>
                        </div>

                        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Jelajahi Formasi CPNS
                        </h2>

                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
                            Temukan posisi yang sesuai dengan pendidikan,
                            keahlian, dan lokasi yang kamu inginkan.
                        </p>
                    </div>

                    {/* Search utama */}
                    <div className="mb-6">
                        <div className="relative">
                            <Search
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Cari nama jabatan, jurusan, instansi, atau kata kunci..."
                                className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-12 text-sm shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 sm:text-base"
                            />

                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                    aria-label="Hapus pencarian"
                                >
                                    <X size={18} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Layout filter dan hasil */}
                    <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
                        {/* Sidebar desktop */}
                        <aside className="hidden lg:block">
                            <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                <div className="mb-6 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <SlidersHorizontal
                                            size={18}
                                            className="text-blue-600"
                                        />
                                        <h3 className="font-bold text-slate-900">
                                            Filter Formasi
                                        </h3>
                                    </div>

                                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                                        Filter
                                    </span>
                                </div>

                                {renderFilters()}
                            </div>
                        </aside>

                        {/* Konten hasil */}
                        <div className="min-w-0">
                            {/* Mobile filter */}
                            <div className="mb-4 lg:hidden">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowMobileFilters((previous) => !previous)
                                    }
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm"
                                >
                                    <SlidersHorizontal size={17} />
                                    {showMobileFilters
                                        ? "Tutup Filter"
                                        : "Filter Formasi"}

                                    {hasActiveFilters && (
                                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs text-white">
                                            Aktif
                                        </span>
                                    )}
                                </button>

                                {showMobileFilters && (
                                    <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                                        {renderFilters()}
                                    </div>
                                )}
                            </div>

                            {/* Ringkasan hasil */}
                            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">
                                        Hasil Formasi
                                    </h3>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Ditemukan{" "}
                                        <strong className="text-slate-900">
                                            {totalItems.toLocaleString("id-ID")}
                                        </strong>{" "}
                                        formasi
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
                                            setPageSize(Number(event.target.value))
                                        }
                                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
                                    >
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>
                                        <option value={100}>100</option>
                                    </select>
                                </div>
                            </div>

                            {/* Daftar kartu */}
                            {totalItems === 0 ? (
                                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
                                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
                                        <Search
                                            size={25}
                                            className="text-slate-400"
                                        />
                                    </div>

                                    <h4 className="mt-4 font-bold text-slate-800">
                                        Formasi tidak ditemukan
                                    </h4>

                                    <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                                        Belum ada formasi yang sesuai dengan
                                        pencarianmu. Coba ubah kata kunci atau
                                        filter yang digunakan.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                                    >
                                        Reset Pencarian
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {paginatedFormations.map((formation) => (
                                        <article
                                            key={formation.id}
                                            className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-6"
                                        >
                                            {/* Header kartu */}
                                            <div className="flex flex-col justify-between gap-4 sm:flex-row">
                                                <div className="min-w-0">
                                                    <Link
                                                        to={`/instansi/${createSlug(
                                                            formation.instansi
                                                        )}`}
                                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800"
                                                    >
                                                        <Building2 size={14} />
                                                        <span className="truncate">
                                                            {formation.instansi}
                                                        </span>
                                                    </Link>

                                                    <h4 className="mt-2 text-lg font-bold leading-snug text-slate-900 transition group-hover:text-blue-700 sm:text-xl">
                                                        {formation.nama_jabatan}
                                                    </h4>

                                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                                        <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                                                            {formation.jenis_pengadaan}
                                                        </span>

                                                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                                                            {formation.jenis_formasi}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex h-fit min-w-28 items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 sm:flex-col sm:items-start sm:gap-1">
                                                    <Users
                                                        size={17}
                                                        className="text-blue-600"
                                                    />

                                                    <div>
                                                        <p className="text-xs text-slate-500">
                                                            Kebutuhan
                                                        </p>

                                                        <p className="text-xl font-bold text-blue-700">
                                                            {Number(
                                                                formation.jumlah || 0
                                                            ).toLocaleString("id-ID")}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Informasi formasi */}
                                            <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                                                <div className="flex items-start gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                                                        <GraduationCap
                                                            size={17}
                                                            className="text-slate-500"
                                                        />
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="text-xs font-medium text-slate-400">
                                                            Pendidikan
                                                        </p>

                                                        <p className="mt-1 text-sm font-medium leading-relaxed text-slate-700">
                                                            {getEducationItems(
                                                                formation
                                                            ).join(" | ") || "-"}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-start gap-3">
                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                                                        <MapPin
                                                            size={17}
                                                            className="text-slate-500"
                                                        />
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="text-xs font-medium text-slate-400">
                                                            Lokasi Formasi
                                                        </p>

                                                        <p className="mt-1 text-sm font-medium text-slate-700">
                                                            {formation.lokasi_formasi || "-"}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div>
                                                    <p className="text-xs font-medium text-slate-400">
                                                        Rentang Usia
                                                    </p>

                                                    <p className="mt-1 text-sm font-semibold text-slate-700">
                                                        {formation.usia_min ?? "-"}{" "}
                                                        - {formation.usia_max ?? "-"}{" "}
                                                        tahun
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-xs font-medium text-slate-400">
                                                        Penghasilan
                                                    </p>

                                                    <p className="mt-1 text-sm font-semibold text-slate-700">
                                                        {formatCurrency(
                                                            formation.penghasilan_min
                                                        )}{" "}
                                                        -{" "}
                                                        {formatCurrency(
                                                            formation.penghasilan_max
                                                        )}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Deskripsi */}
                                            {formation.jobdesc && (
                                                <div className="mt-5 border-t border-slate-100 pt-4">
                                                    <p className="text-xs font-semibold text-slate-400">
                                                        DESKRIPSI PEKERJAAN
                                                    </p>

                                                    <p className="mt-2 line-clamp-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                                                        {formation.jobdesc}
                                                    </p>
                                                </div>
                                            )}
                                        </article>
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
                                        formasi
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
                        </div>
                    </div>
                </section>

                {/* Preview Instansi */}
                <section className="mt-16">
                    <InstitutionPreview institutions={institutions} />
                </section>
            </main>
        </>
    );
}
