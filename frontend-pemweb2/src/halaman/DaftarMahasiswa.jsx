import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ambilDaftarMahasiswa, hapusMahasiswa } from '../api/layananMahasiswa'

export default function DaftarMahasiswa() {
  const [daftar, setDaftar] = useState([])
  const [meta, setMeta] = useState(null)
  const [halaman, setHalaman] = useState(1)
  const [cari, setCari] = useState('')
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const [pesanGalat, setPesanGalat] = useState('')
  const [pemicuUlang, setPemicuUlang] = useState(0)

  useEffect(() => {
    let dibatalkan = false

    async function muatData() {
      setSedangMemuat(true)
      setPesanGalat('')

      try {
        const hasil = await ambilDaftarMahasiswa({
          page: halaman,
          cari: cari,
          per_halaman: 10,
        })

        if (dibatalkan === false) {
          setDaftar(hasil.data)
          setMeta(hasil.meta)
        }
      } catch (galat) {
        if (dibatalkan === false) {
          setPesanGalat('Gagal memuat data mahasiswa')
        }
      } finally {
        if (dibatalkan === false) {
          setSedangMemuat(false)
        }
      }
    }

    const penunda = setTimeout(muatData, 400)
    return () => {
      dibatalkan = true
      clearTimeout(penunda)
    }
  }, [halaman, cari, pemicuUlang])

  async function tanganiHapus(id, nama) {
    const konfirmasi = window.confirm(`Yakin ingin menghapus mahasiswa "${nama}"?`)
    if (!konfirmasi) return

    try {
      await hapusMahasiswa(id)
      setPemicuUlang((prev) => prev + 1)
    } catch (galat) {
      alert(galat.response?.data?.pesan || 'Gagal menghapus data mahasiswa')
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '40px auto' }}>
      <h1>Daftar Mahasiswa</h1>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <input
          type="search"
          placeholder="Cari nama atau NIM"
          value={cari}
          onChange={(peristiwa) => {
            setHalaman(1)
            setCari(peristiwa.target.value)
          }}
        />
        <Link to="/mahasiswa/tambah">
          <button type="button">+ Tambah Mahasiswa</button>
        </Link>
      </div>

      {sedangMemuat && <p>Memuat data</p>}
      {pesanGalat && <p style={{ color: 'crimson' }}>{pesanGalat}</p>}
      {sedangMemuat === false && daftar.length === 0 && <p>Data tidak ditemukan</p>}

      <table border="1" cellPadding="8" style={{ width: '100%', marginTop: 16 }}>
        <thead>
          <tr>
            <th>NIM</th>
            <th>Nama</th>
            <th>Angkatan</th>
            <th>IPK</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {daftar.map((mahasiswa) => (
            <tr key={mahasiswa.id}>
              <td>{mahasiswa.nim}</td>
              <td>{mahasiswa.nama}</td>
              <td>{mahasiswa.angkatan}</td>
              <td>{mahasiswa.ipk}</td>
              <td>
                <button type="button" onClick={() => tanganiHapus(mahasiswa.id, mahasiswa.nama)}>
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {meta && (
        <div style={{ marginTop: 16 }}>
          <button onClick={() => setHalaman(halaman - 1)} disabled={halaman <= 1}>
            Sebelumnya
          </button>
          <span style={{ margin: '0 12px' }}>
            Halaman {meta.current_page} dari {meta.last_page}
          </span>
          <button
            onClick={() => setHalaman(halaman + 1)}
            disabled={meta.current_page >= meta.last_page}
          >
            Berikutnya
          </button>
        </div>
      )}
    </div>
  )
}