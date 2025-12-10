package com.stageplatform.service.auth;

import com.stageplatform.dto.auth.RegisterRequest;
import com.stageplatform.model.User;
import com.stageplatform.model.Account;
import com.stageplatform.model.Domain;
import com.stageplatform.model.Role;
import com.stageplatform.repository.auth.UserRepository;
import com.stageplatform.repository.account.AccountRepository;
import com.stageplatform.repository.domain.DomainRepository;
import com.stageplatform.repository.role.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RegisterService {

    private final UserRepository userRepository;
    private final AccountRepository accountRepository;
    private final DomainRepository domainRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public RegisterService(UserRepository userRepository, 
                           AccountRepository accountRepository,
                           DomainRepository domainRepository,
                           RoleRepository roleRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.accountRepository = accountRepository;
        this.domainRepository = domainRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public User register(RegisterRequest request) {
        System.out.println("🔵 [RegisterService] Vérification email: " + request.getEmailAddress());
        
        // ✅ CORRECTION: Utiliser UserRepository au lieu de AccountRepository
        if (userRepository.existsByEmailAddress(request.getEmailAddress())) {
            System.out.println("❌ Email déjà existant: " + request.getEmailAddress());
            throw new RuntimeException("Un compte existe déjà avec cet email");
        }
        
        System.out.println("✅ Email disponible");

        // Récupérer le domaine et le rôle
        Domain domain = domainRepository.findById(request.getDomainId())
            .orElseThrow(() -> new RuntimeException("Domaine introuvable"));
        Role role = roleRepository.findById(request.getRoleId())
            .orElseThrow(() -> new RuntimeException("Rôle introuvable"));

        // Créer l'utilisateur
        User user = new User();
        user.setName(request.getName());
        user.setCity(request.getCity());
        user.setDiplomat(request.getDiplomat());
        user.setEmailAddress(request.getEmailAddress());
        user.setPhoneNumber(request.getPhoneNumber());
        
        System.out.println("💾 Sauvegarde User: " + user.getName() + ", email: " + user.getEmailAddress());
        user = userRepository.save(user);
        System.out.println("✅ User sauvegardé - ID: " + user.getId());

        // Créer le compte
        String encodedPassword = passwordEncoder.encode(request.getPassword());
        Account account = new Account();
        account.setLogin(request.getLogin());
        account.setPassword(encodedPassword);
        account.setActive(true);
        account.setUser(user);
        account.setDomain(domain);
        account.setRole(role);
        
        System.out.println("💾 Sauvegarde Account: login=" + account.getLogin());
        accountRepository.save(account);
        System.out.println("✅ Account sauvegardé - ID: " + account.getId());

        return user;
    }
}