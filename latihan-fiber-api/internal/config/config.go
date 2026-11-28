package config

import (
	"os"
	"strconv"

	"github.com/joho/godotenv"
)

type Konfigurasi struct {
	Port         string
	NamaApp      string
	NamaAplikasi string
	DbHost       string
	DbPort       string
	DbUser       string
	DbPengguna   string
	DbSandi      string
	DbNama       string
	JwtSecret    string
	JwtTtlMenit  int
}

func Muat() Konfigurasi {
	_ = godotenv.Load()

	ttl, err := strconv.Atoi(ambil("JWT_TTL_MENIT", "120"))
	if err != nil {
		ttl = 120
	}

	user := ambil("DB_USER", ambil("DB_PENGGUNA", "root"))
	port := ambil("APP_PORT", ambil("PORT", "3000"))
	namaApp := ambil("APP_NAME", ambil("NAMA_APLIKASI", ambil("NAMA_APP", "API Praktikum")))

	return Konfigurasi{
		Port:         port,
		NamaApp:      namaApp,
		NamaAplikasi: namaApp,
		DbHost:       ambil("DB_HOST", "127.0.0.1"),
		DbPort:       ambil("DB_PORT", "3306"),
		DbUser:       user,
		DbPengguna:   user,
		DbSandi:      ambil("DB_SANDI", ambil("DB_PASS", "")),
		DbNama:       ambil("DB_NAMA", ambil("DB_NAME", "pemweb2_fiber")),
		JwtSecret:    ambil("JWT_SECRET", "rahasia-bawaan"),
		JwtTtlMenit:  ttl,
	}
}

func ambil(kunci string, bawaan string) string {
	nilai := os.Getenv(kunci)
	if nilai == "" {
		return bawaan
	}
	return nilai
}