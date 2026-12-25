package CampusConnectBackend;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "applications")
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "student_usn")
    private String studentUsn;

    @Column(name = "job_id")
    private Integer jobId;

    private String status = "APPLIED";

    @Column(name = "applied_at")
    private LocalDateTime appliedAt;

    public Application() {
    }

    @PrePersist
    public void setAppliedAt() {
        appliedAt = LocalDateTime.now();
    }

    public Integer getId() {
        return id;
    }

    public String getStudentUsn() {
        return studentUsn;
    }

    public Integer getJobId() {
        return jobId;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public void setStudentUsn(String studentUsn) {
        this.studentUsn = studentUsn;
    }

    public void setJobId(Integer jobId) {
        this.jobId = jobId;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}