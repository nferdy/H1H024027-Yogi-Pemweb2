import klien, { BACKEND_AKTIF } from './klien'

export async function login(email, kataSandi) {
  const payload =
    BACKEND_AKTIF === 'fiber'
      ? { email: email, kata_sandi: kataSandi }
      : { email: email, password: kataSandi }

  const respons = await klien.post('/auth/login', payload)
  return respons.data
}

export async function ambilProfil() {
  const respons = await klien.get('/auth/profil')
  return respons.data
}

export async function logout() {
  const respons = await klien.post('/auth/logout')
  return respons.data
}