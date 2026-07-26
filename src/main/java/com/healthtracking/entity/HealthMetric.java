package com.healthtracking.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "health_metrics")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HealthMetric {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private Double weight; // in kg

    @Column(name = "systolic_blood_pressure")
    private Integer systolicBloodPressure; // Tâm thu (ví dụ: 120)

    @Column(name = "diastolic_blood_pressure")
    private Integer diastolicBloodPressure; // Tâm trương (ví dụ: 80)

    @Column(name = "heart_rate")
    private Integer heartRate; // Nhịp tim (bpm)

    @Column(name = "recorded_at", nullable = false)
    private LocalDateTime recordedAt;

    @PrePersist
    protected void onCreate() {
        if (recordedAt == null) {
            recordedAt = LocalDateTime.now();
        }
    }

    // Helper method to represent blood pressure as string "systolic/diastolic"
    @Transient
    public String getBloodPressureDisplay() {
        if (systolicBloodPressure != null && diastolicBloodPressure != null) {
            return systolicBloodPressure + "/" + diastolicBloodPressure;
        }
        return "N/A";
    }
}
