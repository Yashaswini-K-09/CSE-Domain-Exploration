package CampusConnectBackend;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = {
    "http://127.0.0.1:5500",
    "http://localhost:5500"
})
public class ApplicationController {

    private final ApplicationRepository applicationRepository;
    private final StudentRepository studentRepository;
    private final JobRepository jobRepository;

    public ApplicationController(
            ApplicationRepository applicationRepository,
            StudentRepository studentRepository,
            JobRepository jobRepository) {

        this.applicationRepository = applicationRepository;
        this.studentRepository = studentRepository;
        this.jobRepository = jobRepository;
    }

    // Apply for a job
    @PostMapping
    public ResponseEntity<String> apply(
            @RequestBody ApplicationRequest request) {

        if (request.studentUsn() == null ||
                request.studentUsn().isBlank() ||
                request.jobId() == null) {

            return ResponseEntity.badRequest()
                    .body("USN and Job ID are required.");
        }

        if (!studentRepository.existsByUsn(
                request.studentUsn())) {

            return ResponseEntity.badRequest()
                    .body("Student not found.");
        }

        if (!jobRepository.existsById(request.jobId())) {

            return ResponseEntity.badRequest()
                    .body("Job not found.");
        }

        if (applicationRepository
                .existsByStudentUsnAndJobId(
                    request.studentUsn(),
                    request.jobId())) {

            return ResponseEntity.badRequest()
                    .body("Already applied for this job.");
        }

        Application application = new Application();

        application.setStudentUsn(request.studentUsn());
        application.setJobId(request.jobId());

        applicationRepository.save(application);

        return ResponseEntity.ok(
                "Application submitted successfully!"
        );
    }

    // View applications of one student
    @GetMapping("/student/{usn}")
    public List<Application> getStudentApplications(
            @PathVariable String usn) {

        return applicationRepository.findByStudentUsn(usn);
    }

    // Admin: View all applications
    @GetMapping
    public List<Application> getAllApplications() {

        return applicationRepository.findAll();
    }

    // Admin: Update application status
    @PutMapping("/{id}/status")
    public ResponseEntity<String> updateStatus(
            @PathVariable Integer id,
            @RequestBody StatusRequest request) {

        var optionalApplication =
                applicationRepository.findById(id);

        if (optionalApplication.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        if (request.status() == null ||
                !List.of("APPLIED", "SHORTLISTED",
                         "REJECTED", "SELECTED")
                        .contains(request.status())) {

            return ResponseEntity.badRequest()
                    .body("Invalid application status.");
        }

        Application application =
                optionalApplication.get();

        application.setStatus(request.status());

        applicationRepository.save(application);

        return ResponseEntity.ok(
                "Application status updated."
        );
    }
}