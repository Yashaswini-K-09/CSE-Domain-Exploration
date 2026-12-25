package CampusConnectBackend;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = {
    "http://127.0.0.1:5500",
    "http://localhost:5500"
})
public class JobController {

    private final JobRepository jobRepository;

    public JobController(JobRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    // GET - View all jobs
    @GetMapping
    public List<Job> getAllJobs() {

        return jobRepository.findAll();
    }

    // POST - Add a new job
    @PostMapping
    public Job addJob(@RequestBody Job job) {

        return jobRepository.save(job);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Job> updateJob(
            @PathVariable Integer id,
            @RequestBody Job updatedJob) {

        var optionalJob = jobRepository.findById(id);

        if (optionalJob.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Job job = optionalJob.get();

        job.setCompany(updatedJob.getCompany());
        job.setJobRole(updatedJob.getJobRole());
        job.setLocation(updatedJob.getLocation());
        job.setEligibility(updatedJob.getEligibility());
        job.setDescription(updatedJob.getDescription());

        jobRepository.save(job);

        return ResponseEntity.ok(job);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteJob(
            @PathVariable Integer id) {

        if (!jobRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        jobRepository.deleteById(id);

        return ResponseEntity.ok("Job deleted successfully.");
    }
}