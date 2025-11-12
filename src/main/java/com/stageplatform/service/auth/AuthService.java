
package com.stageplatform.service.auth;

import com.stageplatform.dto.auth.LoginRequest;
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

    public boolean login(LoginRequest request) {
        Account account = accountRepository.findByLogin(request.getLogin());

        if (account == null) {
            return false; // login inexistant
        }

        // Vérifie si le mot de passe correspond
        return passwordEncoder.matches(request.getPassword(), account.getPassword());
    }
}
