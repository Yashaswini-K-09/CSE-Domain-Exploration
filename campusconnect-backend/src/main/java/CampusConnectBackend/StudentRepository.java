package CampusConnectBackend;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface StudentRepository
        extends JpaRepository<Student, Integer> {

    Optional<Student> findByUsn(String usn);
    boolean existsByUsn(String usn);

}