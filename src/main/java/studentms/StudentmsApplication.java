package studentms;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "studentms")
public class StudentmsApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentmsApplication.class, args);
    }
}