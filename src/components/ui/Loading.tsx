export default function Loading() {
    return (
        <div className="flex min-h-64 items-center justify-center">
            <div className="flex items-center gap-3 text-slate-500">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
                <span className="text-sm">Memuat data formasi...</span>
            </div>
        </div>
    );
}