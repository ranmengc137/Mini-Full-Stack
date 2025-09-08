package com.example.users;

import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public Page<User> list(int page, int size) {
        return repo.findAll(PageRequest.of(page, size, Sort.by("id").descending()));
    }

    public User create(User u) {
        return repo.save(u);
    }

    public User update(Long id, User u) {
        User db = repo.findById(id).orElseThrow();
        db.setName(u.getName());
        db.setAge(u.getAge());
        db.setEmail(u.getEmail());
        return repo.save(db);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}