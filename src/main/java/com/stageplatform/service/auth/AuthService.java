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
        System.out.println("[AuthService] Tentative de connexion pour: " + request.getLogin());
        
        return accountRepository.findByLogin(request.getLogin())
            .map(account -> {
                System.out.println(" [AuthService] Compte trouvé: " + account.getLogin());
                
                // VÉRIFICATION 1: Mot de passe
                if (!passwordEncoder.matches(request.getPassword(), account.getPassword())) {
                    System.out.println(" [AuthService] Mot de passe incorrect");
                    return new LoginResponse(false, "Identifiants invalides", null, null, null, null);
                }
                System.out.println("[AuthService] Mot de passe correct");
                
                //  VÉRIFICATION 2: Compte actif
                if (!account.isActive()) {
                    System.out.println(" [AuthService] Compte désactivé - ID: " + account.getId());
                    return new LoginResponse(false, "Votre compte a été désactivé. Veuillez contacter l'administrateur.", null, null, null, null);
                }
                System.out.println("[AuthService] Compte actif");
                
                // Extraction des informations
                Long userId = account.getUser() != null ? account.getUser().getId() : null;
                String role = account.getRole() != null ? account.getRole().getName() : null;
                Long accountId = account.getId_acc();
                
                System.out.println("[AuthService] Connexion réussie:");
                System.out.println("   - User ID: " + userId);
                System.out.println("   - Account ID: " + accountId);
                System.out.println("   - Role: " + role);
                System.out.println("   - Active: " + account.isActive());
                
                return new LoginResponse(true, "Connexion réussie", userId, account.getLogin(), role, accountId);
            })
            .orElseGet(() -> {
                System.out.println("[AuthService] Aucun compte trouvé pour: " + request.getLogin());
                return new LoginResponse(false, "Identifiants invalides", null, null, null, null);
            });
    }
}