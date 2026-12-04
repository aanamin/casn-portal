export interface FormationRequirement {
    id: string;
    nama: string;
    mandatory: number;
    jenis_formasi_id: string | null;
    jenis_formasi_nama: string | null;
    jabatan_id: string | null;
    lokasi_formasi_id: string | null;
}

export interface Formation {
    id: string;
    event_id: string;
    nama_event: string;
    rekrutmen_id: string;

    instansi: string;
    jenis_pengadaan: string;
    jenis_formasi: string;
    periode: number;

    jabatan_kode: string;
    nama_jabatan: string;

    group_pendidikan: string;
    nama_pendidikan: string;

    lokasi_formasi: string;

    is_disabilitas: string;
    jumlah: number;

    usia_min: number;
    usia_max: number;

    jobdesc: string;

    penghasilan_min: number;
    penghasilan_max: number;

    is_butuh_str: string | null;

    persyaratan: FormationRequirement[];
}

export interface FormationApiResponse {
    status: number;
    error: boolean;
    message: string;
    data: Formation[];
}