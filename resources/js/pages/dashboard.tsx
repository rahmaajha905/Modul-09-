import { Head } from '@inertiajs/react';
import { dashboard } from '@/routes';

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard SiPustaka" />

            <div className="flex flex-col gap-6 p-4">
                <div>
                    <h1 className="text-2xl font-bold">
                        Dashboard SiPustaka
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Selamat datang di Sistem Informasi Perpustakaan SiPustaka.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <p className="text-sm text-muted-foreground">
                            Total Koleksi Buku
                        </p>
                        <h2 className="mt-3 text-3xl font-bold">1</h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Buku tersedia dalam sistem
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <p className="text-sm text-muted-foreground">
                            Total Peminjaman
                        </p>
                        <h2 className="mt-3 text-3xl font-bold">0</h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Data peminjaman tercatat
                        </p>
                    </div>

                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <p className="text-sm text-muted-foreground">
                            Total Pengguna
                        </p>
                        <h2 className="mt-3 text-3xl font-bold">2</h2>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Admin dan pengguna terdaftar
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border bg-card p-6 shadow-sm">
                    <h2 className="text-lg font-semibold">
                        Selamat Datang di SiPustaka
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        SiPustaka merupakan sistem informasi perpustakaan
                        untuk mengelola koleksi buku, peminjaman, dan
                        pengguna secara terintegrasi.
                    </p>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
