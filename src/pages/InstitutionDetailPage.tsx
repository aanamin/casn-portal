
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    Search,
    SlidersHorizontal,
    X,
    ArrowUpDown,
    Building2,
    Users,
    BriefcaseBusiness,
    MapPin,
    GraduationCap,
    ChevronLeft,
    ChevronRight,
    ArrowLeft,
    ArrowUpRight,
    RotateCcw,
    Wallet,
    CalendarDays,
} from "lucide-react";

import { useFormations } from "../hooks/useFormations";

const PAGE_SIZE_OPTIONS = [10, 20, 50];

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

function getEducationItems(formation: {
    nama_pendidikan?: unknown;
    group_pendidikan?: unknown;
}) {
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

function formatNumber(value: number) {
    return value.toLocaleString("id-ID");
}

function formatCurrency(value: number) {
    return `Rp ${formatNumber(value)}`;
}

function getPageNumbers(currentPage: number, totalPages: number) {
    const pages: (number | string)[] = [];

    if (totalPages <= 5) {
        for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
        }

        return pages;
    }

    pages.push(1);

    if (currentPage > 3) {
        pages.push("...");
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
        pages.push(i);
    }

    if (currentPage < totalPages - 2) {
        pages.push("...");
    }

    pages.push(totalPages);

    return pages;
}

export default function InstitutionDetailPage() {
    const { slug } = useParams();

    const {
        data: formations = [],
        isLoading,
        isError,
        error,
    } = useFormations();

    // Search dan filter states
    const [search, setSearch] = useState("");
    const [education, setEducation] = useState("");
    const [location, setLocation] = useState("");
    const [formationType, setFormationType] = useState("");
    const [sortBy, setSortBy] = useState("default");

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    // Debounced search states
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [debouncedEducation, setDebouncedEducation] = useState("");
    const [debouncedLocation, setDebouncedLocation] = useState("");
    const [debouncedFormationType, setDebouncedFormationType] = useState("");

    // Debounce pencarian agar filtering tidak dijalankan
    // pada setiap perubahan karakter.
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
            setDebouncedEducation(education);
            setDebouncedLocation(location);
            setDebouncedFormationType(formationType);
        }, 300);

        return () => clearTimeout(timer);
    }, [search, education, location, formationType]);

    // Filter berdasarkan instansi
    const institutionFormations = useMemo(() => {
        return formations.filter(
            (formation) =>
                createSlug(formation.instansi || "") === slug
        );
    }, [formations, slug]);

    const institutionName =
        institutionFormations[0]?.instansi ?? "";

    // Statistik instansi
    const totalNeeds = useMemo(() => {
        return institutionFormations.reduce(
            (total, formation) =>
                total + (Number(formation.jumlah) || 0),
            0
        );
    }, [institutionFormations]);

    const totalLocations = useMemo(() => {
        return new Set(
            institutionFormations
                .map((formation) =>
                    getText(formation.lokasi_formasi).trim()
                )
                .filter(Boolean)
        ).size;
    }, [institutionFormations]);

    // Filtering formasi
    const filteredFormations = useMemo(() => {
        let result = [...institutionFormations];

        const searchKeyword = debouncedSearch.toLowerCase().trim();
        const educationKeyword = debouncedEducation.toLowerCase().trim();
        const locationKeyword = debouncedLocation.toLowerCase().trim();
        const formationTypeKeyword =
            debouncedFormationType.toLowerCase().trim();

        // Search jabatan atau kata kunci
        if (searchKeyword) {
            result = result.filter((formation) => {
                const searchableText = [
                    formation.nama_jabatan,
                    formation.group_pendidikan,
                    formation.nama_pendidikan,
                    formation.lokasi_formasi,
                    formation.jenis_formasi,
                    formation.jobdesc,
                ]
                    .map((value) => getText(value).toLowerCase())
                    .join(" ");

                return searchableText.includes(searchKeyword);
            });
        }

        // Filter pendidikan / jurusan
        if (educationKeyword) {
            result = result.filter((formation) => {
                const educationItems = getEducationItems(formation);

                return educationItems.some((item) =>
                    item.toLowerCase().includes(educationKeyword)
                );
            });
        }

        // Filter lokasi
        if (locationKeyword) {
            result = result.filter((formation) =>
                getText(formation.lokasi_formasi)
                    .toLowerCase()
                    .includes(locationKeyword)
            );
        }

        // Filter jenis formasi
        if (formationTypeKeyword) {
            result = result.filter((formation) =>
                getText(formation.jenis_formasi)
                    .toLowerCase()
                    .includes(formationTypeKeyword)
            );
        }

        // Sorting berdasarkan jumlah kebutuhan
        if (sortBy === "highest") {
            result.sort(
                (a, b) =>
                    Number(b.jumlah || 0) - Number(a.jumlah || 0)
            );
        } else if (sortBy === "lowest") {
            result.sort(
                (a, b) =>
                    Number(a.jumlah || 0) - Number(b.jumlah || 0)
            );
        }

        return result;
    }, [
        institutionFormations,
        debouncedSearch,
        debouncedEducation,
        debouncedLocation,
        debouncedFormationType,
        sortBy,
    ]);

    // Reset halaman ketika filter atau sorting berubah
    useEffect(() => {
        setCurrentPage(1);
    }, [
        debouncedSearch,
        debouncedEducation,
        debouncedLocation,
        debouncedFormationType,
        sortBy,
        pageSize,
    ]);

    // Pagination calculation
    const totalPages = Math.ceil(
        filteredFormations.length / pageSize
    );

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

    const startResult =
        filteredFormations.length === 0
            ? 0
            : (safeCurrentPage - 1) * pageSize + 1;

    const endResult = Math.min(
        safeCurrentPage * pageSize,
        filteredFormations.length
    );

    const pageNumbers = getPageNumbers(
        safeCurrentPage,
        totalPages
    );

    // Reset seluruh filter
    const resetFilters = () => {
        setSearch("");
        setEducation("");
        setLocation("");
        setFormationType("");
        setSortBy("default");
        setCurrentPage(1);
    };

    const hasActiveFilters =
        search !== "" ||
        education !== "" ||
        location !== "" ||
        formationType !== "" ||
        sortBy !== "default";

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-50">
                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                    <div className="animate-pulse space-y-6">
                        <div className="h-5 w-40 rounded bg-slate-200" />
                        <div className="h-40 rounded-2xl bg-slate-200" />

                        <div className="grid gap-4 sm:grid-cols-3">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="h-28 rounded-xl bg-slate-200"
                                />
                            ))}
                        </div>

                        <div className="h-64 rounded-2xl bg-slate-200" />

                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="h-48 rounded-xl bg-slate-200"
                            />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
                <div className="w-full max-w-md rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
                        <X size={26} className="text-red-500" />
                    </div>

                    <h2 className="mt-4 text-xl font-bold text-slate-900">
                        Gagal Memuat Data
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        {error instanceof Error
                            ? error.message
                            : "Terjadi kesalahan saat mengambil data formasi."}
                    </p>

                    <Link
                        to="/instansi"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        <ArrowLeft size={16} />
                        Kembali ke Daftar Instansi
                    </Link>
                </div>
            </div>
        );
    }

    if (institutionFormations.length === 0) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
                <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
                        <Building2
                            size={30}
                            className="text-blue-600"
                        />
                    </div>

                    <h1 className="mt-5 text-2xl font-bold text-slate-900">
                        Instansi Tidak Ditemukan
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        Data instansi yang kamu cari tidak tersedia
                        atau alamat halaman sudah tidak valid.
                    </p>

                    <Link
                        to="/instansi"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        <ArrowLeft size={16} />
                        Kembali ke Daftar Instansi
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* Breadcrumb */}
                <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
                    <Link
                        to="/"
                        className="text-slate-500 transition hover:text-blue-600"
                    >
                        Beranda
                    </Link>

                    <span className="text-slate-300">/</span>

                    <Link
                        to="/instansi"
                        className="text-slate-500 transition hover:text-blue-600"
                    >
                        Daftar Instansi
                    </Link>

                    <span className="text-slate-300">/</span>

                    <span className="font-medium text-slate-800">
                        Detail Instansi
                    </span>
                </div>

                {/* Header Instansi */}
                <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-lg sm:p-8">
                    <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
                    <div className="pointer-events-none absolute -bottom-28 right-32 h-64 w-64 rounded-full border-[35px] border-white/10" />

                    <div className="relative z-10">
                        <Link
                            to="/instansi"
                            className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm font-medium text-white/90 transition hover:bg-white/20"
                        >
                            <ArrowLeft size={16} />
                            Kembali ke Daftar Instansi
                        </Link>

                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-inner">
                                <LandmarkIcon />
                            </div>

                            <div>
                                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-50">
                                    <span className="h-2 w-2 rounded-full bg-green-400" />
                                    Instansi Pembuka CPNS
                                </div>

                                <h1 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                                    {institutionName}
                                </h1>

                                <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                                    Informasi lengkap formasi CPNS,
                                    kualifikasi pendidikan, lokasi penempatan,
                                    dan kebutuhan pegawai pada instansi ini.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Statistik */}
                <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500">
                                    Total Formasi
                                </p>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    {formatNumber(institutionFormations.length)}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                    Formasi tersedia
                                </p>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                                <BriefcaseBusiness
                                    size={23}
                                    className="text-blue-600"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500">
                                    Total Kebutuhan
                                </p>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    {formatNumber(totalNeeds)}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                    Jumlah pegawai dibutuhkan
                                </p>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                                <Users
                                    size={23}
                                    className="text-emerald-600"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-slate-500">
                                    Lokasi Penempatan
                                </p>

                                <p className="mt-2 text-3xl font-bold text-slate-900">
                                    {formatNumber(totalLocations)}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                    Lokasi formasi tersedia
                                </p>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50">
                                <MapPin
                                    size={23}
                                    className="text-orange-600"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Daftar Formasi */}
                <section className="mt-10">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                            <div className="flex items-center gap-2">
                                <div className="h-7 w-1 rounded-full bg-blue-600" />

                                <h2 className="text-2xl font-bold text-slate-900">
                                    Daftar Formasi
                                </h2>
                            </div>

                            <p className="mt-2 text-sm text-slate-500">
                                Temukan posisi dan kualifikasi yang sesuai
                                dengan latar belakang pendidikan kamu.
                            </p>
                        </div>

                        <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
                            <BriefcaseBusiness size={16} />

                            {formatNumber(filteredFormations.length)} hasil
                        </div>
                    </div>

                    {/* Panel Search dan Filter */}
                    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                                    <SlidersHorizontal
                                        size={19}
                                        className="text-blue-600"
                                    />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-slate-900">
                                        Pencarian dan Filter
                                    </h3>

                                    <p className="text-xs text-slate-500">
                                        Sesuaikan hasil berdasarkan kriteria
                                        yang kamu inginkan.
                                    </p>
                                </div>
                            </div>

                            {hasActiveFilters && (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex items-center gap-2 self-start rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 sm:self-auto"
                                >
                                    <RotateCcw size={15} />
                                    Reset Filter
                                </button>
                            )}
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {/* Search Jabatan */}
                            <div className="sm:col-span-2">
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Cari Jabatan atau Kata Kunci
                                </label>

                                <div className="relative">
                                    <Search
                                        size={18}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(event) =>
                                            setSearch(event.target.value)
                                        }
                                        placeholder="Ketik nama jabatan, jurusan, atau kata kunci..."
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-11 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    />

                                    {search && (
                                        <button
                                            type="button"
                                            onClick={() => setSearch("")}
                                            aria-label="Hapus pencarian"
                                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-red-500"
                                        >
                                            <X size={17} />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Pendidikan */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Pendidikan / Jurusan
                                </label>

                                <div className="relative">
                                    <GraduationCap
                                        size={18}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="text"
                                        value={education}
                                        onChange={(event) =>
                                            setEducation(event.target.value)
                                        }
                                        placeholder="Contoh: S-1 Sistem Informasi"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    />
                                </div>

                                <p className="mt-1.5 text-xs text-slate-400">
                                    Ketik sebagian nama pendidikan atau jurusan.
                                </p>
                            </div>

                            {/* Lokasi */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Lokasi Formasi
                                </label>

                                <div className="relative">
                                    <MapPin
                                        size={18}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="text"
                                        value={location}
                                        onChange={(event) =>
                                            setLocation(event.target.value)
                                        }
                                        placeholder="Contoh: Jakarta"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    />
                                </div>

                                <p className="mt-1.5 text-xs text-slate-400">
                                    Cari berdasarkan daerah atau lokasi.
                                </p>
                            </div>

                            {/* Jenis Formasi */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Jenis Formasi
                                </label>

                                <div className="relative">
                                    <BriefcaseBusiness
                                        size={18}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="text"
                                        value={formationType}
                                        onChange={(event) =>
                                            setFormationType(event.target.value)
                                        }
                                        placeholder="Contoh: Umum, Disabilitas"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    />
                                </div>
                            </div>

                            {/* Sorting */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Urutkan Jumlah Kebutuhan
                                </label>

                                <div className="relative">
                                    <ArrowUpDown
                                        size={18}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <select
                                        value={sortBy}
                                        onChange={(event) =>
                                            setSortBy(event.target.value)
                                        }
                                        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
                                    >
                                        <option value="default">
                                            Urutan Default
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

                        {hasActiveFilters && (
                            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                                <span className="text-xs font-medium text-slate-500">
                                    Filter aktif:
                                </span>

                                {search && (
                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                        Kata kunci: {search}
                                    </span>
                                )}

                                {education && (
                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                        Pendidikan: {education}
                                    </span>
                                )}

                                {location && (
                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                        Lokasi: {location}
                                    </span>
                                )}

                                {formationType && (
                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                        Jenis: {formationType}
                                    </span>
                                )}

                                {sortBy !== "default" && (
                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                        {sortBy === "highest"
                                            ? "Kebutuhan terbanyak"
                                            : "Kebutuhan paling sedikit"}
                                    </span>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Informasi Hasil */}
                    <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <p className="text-sm text-slate-600">
                                Menampilkan{" "}
                                <span className="font-semibold text-slate-900">
                                    {formatNumber(startResult)}–{formatNumber(endResult)}
                                </span>{" "}
                                dari{" "}
                                <span className="font-semibold text-slate-900">
                                    {formatNumber(filteredFormations.length)}
                                </span>{" "}
                                formasi
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <label
                                htmlFor="pageSize"
                                className="text-sm text-slate-500"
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
                                {PAGE_SIZE_OPTIONS.map((size) => (
                                    <option key={size} value={size}>
                                        {size}
                                    </option>
                                ))}
                            </select>

                            <span className="text-sm text-slate-500">
                                per halaman
                            </span>
                        </div>
                    </div>

                    {/* Hasil Formasi */}
                    <div className="mt-4 space-y-4">
                        {filteredFormations.length === 0 ? (
                            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
                                    <Search
                                        size={28}
                                        className="text-slate-400"
                                    />
                                </div>

                                <h3 className="mt-4 text-lg font-bold text-slate-900">
                                    Formasi Tidak Ditemukan
                                </h3>

                                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                                    Tidak ada formasi yang sesuai dengan
                                    kriteria pencarian kamu. Coba ubah
                                    kata kunci atau filter yang digunakan.
                                </p>

                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    <RotateCcw size={16} />
                                    Reset Pencarian
                                </button>
                            </div>
                        ) : (
                            paginatedFormations.map((formation) => (
                                <article
                                    key={formation.id}
                                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md sm:p-6"
                                >
                                    {/* Card Header */}
                                    <div className="flex flex-col justify-between gap-4 sm:flex-row">
                                        <div className="min-w-0">
                                            <div className="mb-2 flex flex-wrap items-center gap-2">
                                                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                                    {formation.jenis_pengadaan || "CPNS"}
                                                </span>

                                                {formation.jenis_formasi && (
                                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                                                        {formation.jenis_formasi}
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="text-lg font-bold leading-snug text-slate-900 transition group-hover:text-blue-700 sm:text-xl">
                                                {formation.nama_jabatan || "Nama jabatan tidak tersedia"}
                                            </h3>

                                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <MapPin size={15} />
                                                    {formation.lokasi_formasi || "Lokasi tidak tersedia"}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex h-fit shrink-0 items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 sm:min-w-32 sm:flex-col sm:items-start sm:gap-1">
                                            <Users
                                                size={18}
                                                className="text-blue-600"
                                            />

                                            <div>
                                                <p className="text-xs font-medium text-blue-600">
                                                    Kebutuhan
                                                </p>

                                                <p className="text-2xl font-bold leading-tight text-blue-800">
                                                    {formatNumber(
                                                        Number(formation.jumlah) || 0
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Card Details */}
                                    <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-4">
                                        <div className="flex gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50">
                                                <GraduationCap
                                                    size={18}
                                                    className="text-violet-600"
                                                />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="text-xs text-slate-400">
                                                    Pendidikan
                                                </p>

                                                <p className="mt-1 break-words text-sm font-medium leading-5 text-slate-700">
                                                    {getEducationItems(formation).join(" | ") || "-"}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                                                <CalendarDays
                                                    size={18}
                                                    className="text-orange-600"
                                                />
                                            </div>

                                            <div>
                                                <p className="text-xs text-slate-400">
                                                    Rentang Usia
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-slate-700">
                                                    {formation.usia_min ?? "-"} –{" "}
                                                    {formation.usia_max ?? "-"} tahun
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
                                                <Wallet
                                                    size={18}
                                                    className="text-emerald-600"
                                                />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="text-xs text-slate-400">
                                                    Penghasilan
                                                </p>

                                                <p className="mt-1 break-words text-sm font-medium leading-5 text-slate-700">
                                                    {formatCurrency(
                                                        Number(formation.penghasilan_min) || 0
                                                    )}
                                                    {" – "}
                                                    {formatCurrency(
                                                        Number(formation.penghasilan_max) || 0
                                                    )}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-3">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50">
                                                <Building2
                                                    size={18}
                                                    className="text-sky-600"
                                                />
                                            </div>

                                            <div>
                                                <p className="text-xs text-slate-400">
                                                    Jenis Formasi
                                                </p>

                                                <p className="mt-1 text-sm font-medium text-slate-700">
                                                    {formation.jenis_formasi || "-"}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Job Description */}
                                    {formation.jobdesc && (
                                        <div className="mt-5 border-t border-slate-100 pt-4">
                                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                                Deskripsi Pekerjaan
                                            </p>

                                            <p className="whitespace-pre-line text-sm leading-6 text-slate-600">
                                                {formation.jobdesc}
                                            </p>
                                        </div>
                                    )}
                                </article>
                            ))
                        )}
                    </div>

                    {/* Pagination */}
                    {filteredFormations.length > 0 && totalPages > 1 && (
                        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
                            <p className="text-sm text-slate-500">
                                Halaman{" "}
                                <span className="font-semibold text-slate-900">
                                    {safeCurrentPage}
                                </span>{" "}
                                dari{" "}
                                <span className="font-semibold text-slate-900">
                                    {totalPages}
                                </span>
                            </p>

                            <div className="flex flex-wrap items-center justify-center gap-1.5">
                                <button
                                    type="button"
                                    disabled={safeCurrentPage === 1}
                                    onClick={() =>
                                        setCurrentPage((prev) =>
                                            Math.max(prev - 1, 1)
                                        )
                                    }
                                    className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <ChevronLeft size={16} />
                                    <span className="hidden sm:inline">
                                        Sebelumnya
                                    </span>
                                </button>

                                {pageNumbers.map((page, index) => {
                                    if (typeof page !== "number") {
                                        return (
                                            <span
                                                key={`ellipsis-${index}`}
                                                className="px-2 text-slate-400"
                                            >
                                                ...
                                            </span>
                                        );
                                    }

                                    return (
                                        <button
                                            key={page}
                                            type="button"
                                            onClick={() =>
                                                setCurrentPage(page)
                                            }
                                            className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
                                                safeCurrentPage === page
                                                    ? "bg-blue-600 text-white shadow-sm"
                                                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                                            }`}
                                        >
                                            {page}
                                        </button>
                                    );
                                })}

                                <button
                                    type="button"
                                    disabled={safeCurrentPage === totalPages}
                                    onClick={() =>
                                        setCurrentPage((prev) =>
                                            Math.min(prev + 1, totalPages)
                                        )
                                    }
                                    className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <span className="hidden sm:inline">
                                        Selanjutnya
                                    </span>
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    )}
                </section>

                {/* Footer Info */}
                <div className="mt-10 flex flex-col justify-between gap-3 border-t border-slate-200 py-6 text-xs text-slate-400 sm:flex-row sm:items-center">
                    <p>
                        Data formasi bersumber dari portal resmi rekrutmen
                        ASN BKN.
                    </p>

                    <Link
                        to="/instansi"
                        className="inline-flex items-center gap-1 font-medium text-blue-600 transition hover:text-blue-700"
                    >
                        Lihat Instansi Lain
                        <ArrowUpRight size={14} />
                    </Link>
                </div>
            </div>
        </div>
    );
}

function LandmarkIcon() {
    return <Building2 size={30} className="text-white" />;
}
