package repository

import (
	"latihan-fiber-api/internal/config"
	"latihan-fiber-api/internal/model"
)

type ProgramStudiDenganJumlah struct {
	model.ProgramStudi
	JumlahMahasiswa int64 `json:"jumlah_mahasiswa"`
}

func AmbilProgramStudiDenganJumlah() ([]ProgramStudiDenganJumlah, error) {
	var prodiList []model.ProgramStudi
	if err := config.DB.Find(&prodiList).Error; err != nil {
		return nil, err
	}

	var hasil []ProgramStudiDenganJumlah
	for _, ps := range prodiList {
		var count int64
		config.DB.Model(&model.Mahasiswa{}).Where("program_studi_id = ?", ps.ID).Count(&count)
		hasil = append(hasil, ProgramStudiDenganJumlah{
			ProgramStudi:    ps,
			JumlahMahasiswa: count,
		})
	}
	return hasil, nil
}