import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { simpanMahasiswa } from '../api/layananMahasiswa'

export default function TambahMahasiswa() {
  const [form, setForm] = useState({
    program_studi_id: 1,
    nim: '',
    nama: '',
    email: '',
    angkatan: 2024,
    ipk: 3.5,
  })
  const [pesanGalat, setPesanGalat] = useState('')
  const [galatValidasi, setGalatValidasi] = useState([])
  const [sedangMemuat, setSedangMemuat] = useState(false)
  const navigasi = useNavigate()

  function ubahInput(e) {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]:
        name === 'program_studi_id' || name === 'angkatan'
          ? Number(value)
          : name === 'ipk'
          ? parseFloat(value)
          : value,
    }))
  }

  async function tanganiSimpan(e) {
    e.preventDefault()
    setPesanGalat('')
    setGalatValidasi([])
    setSedangMemuat(true)

    try {
      await simpanMahasiswa(form)
      navigasi('/mahasiswa')
    } catch (galat) {
      if (galat.response) {
        const resData = galat.response.data
        setPesanGalat(resData.pesan || resData.message || 'Data tidak valid')

        // Tangani format error validasi Fiber (array) maupun Laravel (object errors)
        if (Array.isArray(resData.galat)) {
          setGalatValidasi(resData.galat.map((g) => `${g.field}: ${g.pesan}`))
        } else if (resData.errors) {
          setGalatValidasi(Object.values(resData.errors).flat())
        }
      } else {
        setPesanGalat('Tidak dapat menghubungi server')
      }
    } finally {
      setSedangMemuat(false)
    }
  }

  return (
    <div style={{ maxWidth: 480, margin: '40px auto' }}>
      <h1>Tambah Mahasiswa</h1>
      {pesanGalat && <p style={{ color: 'crimson' }}>{pesanGalat}</p>}
      {galatValidasi.length > 0 && (
        <ul style={{ color: 'crimson' }}>
          {galatValidasi.map((err, idx) => (
            <li key={idx}>{err}</li>
          ))}
        </ul>
      )}
      <form onSubmit={tanganiSimpan}>
        <div>
          <label>Program Studi ID</label>
          <input name="program_studi_id" type="number" value={form.program_studi_id} onChange={ubahInput} required />
        </div>
        <div>
          <label>NIM</label>
          <input name="nim" type="text" value={form.nim} onChange={ubahInput} required />
        </div>
        <div>
          <label>Nama</label>
          <input name="nama" type="text" value={form.nama} onChange={ubahInput} required />
        </div>
        <div>
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={ubahInput} required />
        </div>
        <div>
          <label>Angkatan</label>
          <input name="angkatan" type="number" value={form.angkatan} onChange={ubahInput} required />
        </div>
        <div>
          <label>IPK</label>
          <input name="ipk" type="number" step="0.01" value={form.ipk} onChange={ubahInput} required />
        </div>
        <div style={{ marginTop: 12 }}>
          <button type="submit" disabled={sedangMemuat}>
            {sedangMemuat ? 'Menyimpan...' : 'Simpan'}
          </button>
          <button type="button" onClick={() => navigasi('/mahasiswa')} style={{ marginLeft: 8 }}>
            Batal
          </button>
        </div>
      </form>
    </div>
  )
}