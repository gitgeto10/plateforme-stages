
package com.stageplatform.service.auth;

import com.stageplatform.dto.auth.LoginRequest;
import com.stageplatform.dto.auth.LoginResponse;
import com.stageplatform.model.Account;
import com.stageplatform.repository.account.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private AccountRepository accountRepository;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public LoginResponse login(LoginRequest request) {
        Account account = accountRepository.findByLogin(request.getLogin());

        if (account == null) {
            return new LoginResponse(false, "Identifiants invalides", null, null, null, null);
        }

        if (account.isBlocked()) {
            return new LoginResponse(false, "Votre compte est bloqué", null, null, null, null);
        }

        boolean match = passwordEncoder.matches(request.getPassword(), account.getPassword());
        if (!match) {
            return new LoginResponse(false, "Identifiants invalides", null, null, null, null);
        }

        Long userId = account.getUser() != null ? account.getUser().getId() : null;
        String role = account.getRole() != null ? account.getRole().getName() : null;
        Long accountId = account.getId_acc();
        return new LoginResponse(true, "Connexion réussie", userId, account.getLogin(), role, accountId);
    }
}
