package studentms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import studentms.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
}