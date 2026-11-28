import klien, { BACKEND_AKTIF } from './klien'

export async function ambilDaftarMahasiswa(parameter) {
  const respons = await klien.get('/mahasiswa', { params: parameter })
  const hasil = respons.data

  // Normalisasi metadata halaman antara Laravel dan Fiber
  const metaNormal =
    BACKEND_AKTIF === 'fiber'
      ? {
          current_page: hasil.meta?.halaman || 1,
          last_page: hasil.meta?.total_halaman || 1,
        }
      : hasil.meta

  return {
    data: hasil.data,
    meta: metaNormal,
  }
}

export async function simpanMahasiswa(data) {
  const respons = await klien.post('/mahasiswa', data)
  return respons.data
}

export async function hapusMahasiswa(id) {
  const respons = await klien.delete(`/mahasiswa/${id}`)
  return respons.data
}