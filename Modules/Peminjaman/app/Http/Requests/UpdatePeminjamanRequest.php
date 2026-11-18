<?php

namespace Modules\Peminjaman\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;

class UpdatePeminjamanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'user_id' => [
                Rule::requiredIf(
                    fn () => Auth::user()?->role === 'admin'
                ),
                'nullable',
                'exists:users,id',
            ],

            'buku_id' => [
                'required',
                'exists:bukus,id',
            ],

            'tanggal_pinjam' => [
                'required',
                'date',
            ],

            'tanggal_kembali' => [
                'nullable',
                'date',
                'after_or_equal:tanggal_pinjam',
            ],

            'status' => [
                'required',
                'in:dipinjam,dikembalikan',
            ],

            'file_bukti' => [
                'nullable',
                'file',
                'mimes:jpg,jpeg,png,pdf',
                'max:2048',
            ],
        ];
    }
}
