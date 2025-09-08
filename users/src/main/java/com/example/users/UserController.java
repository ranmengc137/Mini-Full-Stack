package com.example.users;

import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;

@CrossOrigin(origins = "http://localhost:5173") // Vite dev server
@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService svc;

    public UserController(UserService svc) {
        this.svc = svc;
    }

    @GetMapping
    public Page<User> list(@RequestParam(defaultValue = "0") int page,
                           @RequestParam(defaultValue = "10") int size) {
        return svc.list(page, size);
    }

    @PostMapping
    public User create(@RequestBody User u) {
        return svc.create(u);
    }

    @PutMapping("/{id}")
    public User update(@PathVariable Long id, @RequestBody User u) {
        return svc.update(id, u);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        svc.delete(id);
    }
}