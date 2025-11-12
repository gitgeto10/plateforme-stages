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

    public User register(RegisterRequest request) {
        User user = new User();
        user.setName(request.getName());
        user.setCity(request.getCity());
        user.setDiplomat(request.getDiplomat());
        user.setEmailAddress(request.getEmailAddress());
        user.setPhoneNumber(request.getPhoneNumber());
        userRepository.save(user);

        Domain domain = domainRepository.findById(request.getDomainId())
                .orElseThrow(() -> new RuntimeException("Domaine introuvable"));
        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() -> new RuntimeException("Rôle introuvable"));

        Account account = new Account();
        account.setLogin(request.getLogin());
        account.setPassword(passwordEncoder.encode(request.getPassword()));
        account.setUser(user);
        account.setDomain(domain);
        account.setRole(role);

        accountRepository.save(account);

        return user;
    }
}

