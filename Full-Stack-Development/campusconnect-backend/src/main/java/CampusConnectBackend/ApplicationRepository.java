package CampusConnectBackend;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApplicationRepository
        extends JpaRepository<Application, Integer> {

    List<Application> findByStudentUsn(String studentUsn);

    boolean existsByStudentUsnAndJobId(
        String studentUsn,
        Integer jobId
    );
}