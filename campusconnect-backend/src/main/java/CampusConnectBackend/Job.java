package CampusConnectBackend;

import jakarta.persistence.*;

@Entity
@Table(name = "jobs")
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String company;

    @Column(name = "job_role")
    private String jobRole;

    private String location;

    private String eligibility;

    private String description;

    public Job() {
    }

    public Integer getId() {
        return id;
    }

    public String getCompany() {
        return company;
    }

    public String getJobRole() {
        return jobRole;
    }

    public String getLocation() {
        return location;
    }

    public String getEligibility() {
        return eligibility;
    }

    public String getDescription() {
        return description;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public void setJobRole(String jobRole) {
        this.jobRole = jobRole;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setEligibility(String eligibility) {
        this.eligibility = eligibility;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}