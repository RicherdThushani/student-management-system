package studentms.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import studentms.model.Student;
import studentms.repository.StudentRepository;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentRepository repo;

    // ---------------- ADD STUDENT ----------------
    @PostMapping
    public Student save(@RequestBody Student student) {
        return repo.save(student);
    }

    // ---------------- GET ALL STUDENTS ----------------
    @GetMapping
    public List<Student> getAll() {
        return repo.findAll();
    }

    // ---------------- GET STUDENT BY ID ----------------
    @GetMapping("/{id}")
    public Student getById(@PathVariable Long id) {
        return repo.findById(id).orElse(null);
    }

    // ---------------- UPDATE STUDENT ----------------
    @PutMapping("/{id}")
    public Student updateStudent(@PathVariable Long id,
                                 @RequestBody Student student) {

        student.setId(id);

        return repo.save(student);
    }

    // ---------------- DELETE STUDENT ----------------
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}