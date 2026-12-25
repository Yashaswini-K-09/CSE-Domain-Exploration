package CampusConnectBackend;

import java.util.List;

import org.springframework.web.bind.annotation.*;
import java.util.Optional;
import org.springframework.http.ResponseEntity;

@RestController
@CrossOrigin(origins = {
    "http://127.0.0.1:5500",
    "http://localhost:5500"
})
public class HelloController {

    private final StudentRepository studentRepository;

    public HelloController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }
    @GetMapping("/api/students/{usn}")
    public ResponseEntity<Student> getStudentByUsn(
        @PathVariable String usn) {

        Optional<Student> student =
            studentRepository.findByUsn(usn);

        if (student.isPresent()) {

            return ResponseEntity.ok(student.get());

        } else {

        return ResponseEntity.notFound().build();

    }
}

    // GET API - Welcome message
    @GetMapping("/api/message")
    public String getMessage() {
        return "Welcome to CampusConnect Backend!";
    }

    // POST API - Register student
    @PostMapping("/api/register")
public ResponseEntity<String> registerStudent(
        @RequestBody StudentRegistration student) {

    if (student.name() == null || student.name().isBlank()
            || student.usn() == null || student.usn().isBlank()
            || student.email() == null || student.email().isBlank()
            || student.department() == null || student.department().isBlank()
            || student.phone() == null || student.phone().isBlank()) {

        return ResponseEntity.badRequest()
                .body("All fields are required.");
    }

    if (!student.email().matches(
            "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$")) {

        return ResponseEntity.badRequest()
                .body("Invalid email address.");
    }

    if (!student.phone().matches("\\d{10}")) {

        return ResponseEntity.badRequest()
                .body("Phone number must contain 10 digits.");
    }

    if (studentRepository.existsByUsn(student.usn())) {

        return ResponseEntity.badRequest()
                .body("This USN is already registered.");
    }

    Student newStudent = new Student();

    newStudent.setName(student.name());
    newStudent.setUsn(student.usn());
    newStudent.setEmail(student.email());
    newStudent.setDepartment(student.department());
    newStudent.setPhone(student.phone());

    studentRepository.save(newStudent);

    return ResponseEntity.ok(
            "Registration successful for " + student.name()
    );
}

    // GET API - Retrieve all students
    @GetMapping("/api/students")
    public List<Student> getAllStudents() {

        return studentRepository.findAll();
    }
    @PutMapping("/api/students/{usn}")
public ResponseEntity<String> updateStudent(
        @PathVariable String usn,
        @RequestBody StudentRegistration updatedStudent) {

    Optional<Student> optionalStudent =
            studentRepository.findByUsn(usn);

    if (optionalStudent.isEmpty()) {
        return ResponseEntity.notFound().build();
    }

    Student student = optionalStudent.get();

    student.setName(updatedStudent.name());
    student.setEmail(updatedStudent.email());
    student.setDepartment(updatedStudent.department());
    student.setPhone(updatedStudent.phone());

    studentRepository.save(student);

    return ResponseEntity.ok(
            "Student details updated successfully!"
    );
}
@DeleteMapping("/api/students/{usn}")
public ResponseEntity<String> deleteStudent(
        @PathVariable String usn) {

    Optional<Student> optionalStudent =
            studentRepository.findByUsn(usn);

    if (optionalStudent.isEmpty()) {

        return ResponseEntity.notFound().build();

    }

    studentRepository.delete(optionalStudent.get());

    return ResponseEntity.ok(
            "Student deleted successfully!"
    );
}
}