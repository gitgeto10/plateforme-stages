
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
        return accountRepository.findByLogin(request.getLogin())
            .map(account -> {
                if (!passwordEncoder.matches(request.getPassword(), account.getPassword())) {
                    return new LoginResponse(false, "Identifiants invalides", null, null, null, null);
                }
                Long userId = account.getUser() != null ? account.getUser().getId() : null;
                String role = account.getRole() != null ? account.getRole().getName() : null;
                Long accountId = account.getId_acc();
                return new LoginResponse(true, "Connexion réussie", userId, account.getLogin(), role, accountId);
            })
            .orElse(new LoginResponse(false, "Identifiants invalides", null, null, null, null));
    }
}
