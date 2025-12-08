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
        // Lookup domain and role first so we can set them on the User before saving
        Domain domain = domainRepository.findById(request.getDomainId())
            .orElseThrow(() -> new RuntimeException("Domaine introuvable"));
        Role role = roleRepository.findById(request.getRoleId())
            .orElseThrow(() -> new RuntimeException("Rôle introuvable"));

        // Ensure user.password is set to satisfy DB constraint.
        // Use the same encoded password as the Account so we don't store plaintext.
        String encodedPassword = passwordEncoder.encode(request.getPassword());
        user.setPassword(encodedPassword);
        // set role on user (role_id column is NOT NULL in schema)
        user.setRole(role);
        userRepository.save(user);

        Account account = new Account();
        account.setLogin(request.getLogin());
        // Account.email is @NotBlank and required by validation
        account.setEmail(request.getEmailAddress());
        account.setPassword(encodedPassword);
        account.setUser(user);
        account.setDomain(domain);
        account.setRole(role);

        accountRepository.save(account);

        return user;
    }
}

