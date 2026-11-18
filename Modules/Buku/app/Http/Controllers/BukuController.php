<?php

namespace Modules\Buku\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\Buku\Models\Buku;

class BukuController extends Controller
{
    public function index()
    {
        return Inertia::render('Buku::Index', [
            'bukus' => Buku::latest()->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Buku::Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'penulis' => 'required|string|max:255',
            'penerbit' => 'required|string|max:255',
            'kategori' => 'required|string|max:255',
            'stok' => 'required|integer|min:0',
        ]);

        Buku::create($validated);

        return redirect()->route('buku.index')
            ->with('success', 'Buku berhasil ditambahkan.');
    }

    public function show(int $id)
    {
        $buku = Buku::findOrFail($id);

        return Inertia::render('Buku::Show', [
            'buku' => $buku,
        ]);
    }

    public function edit(int $id)
    {
        $buku = Buku::findOrFail($id);

        return Inertia::render('Buku::Edit', [
            'buku' => $buku,
        ]);
    }

    public function update(Request $request, int $id)
    {
        $buku = Buku::findOrFail($id);

        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'penulis' => 'required|string|max:255',
            'penerbit' => 'required|string|max:255',
            'kategori' => 'required|string|max:255',
            'stok' => 'required|integer|min:0',
        ]);

        $buku->update($validated);

        return redirect()->route('buku.index')
            ->with('success', 'Buku berhasil diperbarui.');
    }

    public function destroy(int $id)
    {
        $buku = Buku::findOrFail($id);
        $buku->delete();

        return redirect()->route('buku.index')
            ->with('success', 'Buku berhasil dihapus.');
    }
}
