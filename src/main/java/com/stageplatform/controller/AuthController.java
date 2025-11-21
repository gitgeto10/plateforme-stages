package com.stageplatform.controller;

import com.stageplatform.model.Account;
import com.stageplatform.repository.AccountRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private final AccountRepository accountRepository;

    public AuthController(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String password = body.get("password");

        if (email == null || password == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(error("Email et mot de passe sont obligatoires"));
        }

        // Try by login then by user email
        Account account = accountRepository.findByLogin(email)
                .orElseGet(() -> accountRepository.findByUser_EmailAddress(email).orElse(null));

        if (account == null || !password.equals(account.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(error("Email ou mot de passe invalide"));
        }

        Map<String, Object> userDto = new HashMap<>();
        userDto.put("id", account.getUser() != null ? account.getUser().getId() : null);
        userDto.put("name", account.getUser() != null ? account.getUser().getName() : account.getLogin());
        userDto.put("email", account.getUser() != null ? account.getUser().getEmailAddress() : account.getLogin());
        userDto.put("role", account.getRole() != null ? account.getRole().getName() : "USER");
        userDto.put("token", "dev-token-no-jwt");

        return ResponseEntity.ok(userDto);
    }

    private Map<String, Object> error(String message) {
        Map<String, Object> res = new HashMap<>();
        res.put("message", message);
        return res;
    }
}
