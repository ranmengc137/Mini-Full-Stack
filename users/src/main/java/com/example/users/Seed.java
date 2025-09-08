package com.example.users;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class Seed implements CommandLineRunner {
    private final UserRepository repo;

    Seed(UserRepository repo) {
        this.repo = repo;
    }

    public void run(String... args) {
        if (repo.count() == 0) {
            repo.save(User.builder().name("Ran").age(29).email("ran@example.com").build());
            repo.save(User.builder().name("Liqing").age(28).email("liqing@example.com").build());
        }
    }
}