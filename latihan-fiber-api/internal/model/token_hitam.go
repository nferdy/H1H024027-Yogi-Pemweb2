package model

import "time"

type TokenHitam struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Token     string    `gorm:"size:512;uniqueIndex" json:"token"`
	CreatedAt time.Time `json:"dibuat_pada"`
}