package com.civicflow.config;

import com.civicflow.entity.Department;
import com.civicflow.repository.DepartmentRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DepartmentBootstrap {

    @Bean
    CommandLineRunner createInitialDepartments(
            DepartmentRepository departmentRepository) {

        return args -> {
            createIfMissing(departmentRepository,
                    "Sanitation", "Garbage collection and waste management");

            createIfMissing(departmentRepository,
                    "Roads", "Road construction and maintenance");

            createIfMissing(departmentRepository,
                    "Water Supply", "Water supply and drainage issues");

            createIfMissing(departmentRepository,
                    "Electricity", "Street lights and electricity issues");

            createIfMissing(departmentRepository,
                    "Public Health", "Public health and sanitation services");

            System.out.println("Department initialization completed.");
        };
    }

    private void createIfMissing(
            DepartmentRepository repository,
            String name,
            String description) {

        if (!repository.existsByNameIgnoreCase(name)) {
            Department department = new Department();
            department.setName(name);
            department.setDescription(description);
            repository.save(department);

            System.out.println("Created department: " + name);
        }
    }
}
