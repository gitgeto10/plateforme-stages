package com.stageplatform.service;

import com.stageplatform.model.Account;
import com.stageplatform.model.Role;
import com.stageplatform.model.User;
import com.stageplatform.repository.AccountRepository;
import com.stageplatform.repository.RoleRepository;
import com.stageplatform.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AdminService {

    private final AccountRepository accountRepo;
    private final UserRepository userRepo;
    private final RoleRepository roleRepo;

    public AdminService(AccountRepository accountRepo,
                        UserRepository userRepo,
                        RoleRepository roleRepo) {
        this.accountRepo = accountRepo;
        this.userRepo = userRepo;
        this.roleRepo = roleRepo;
    }

    public List<Account> getAllAccounts() {
        return accountRepo.findAll();
    }

    public List<Account> getAccountsByRole(String roleName) {
        return accountRepo.findByRole_Name(roleName);
    }

    @Transactional
    public Account createUserWithAccount(String name,
                                         String phone,
                                         String email,
                                         String city,
                                         String diplomat,
                                         String login,
                                         String password,
                                         String roleName) {

        Role role = roleRepo.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleName));

        User user = new User();
        user.setName(name);
        user.setPhoneNumber(phone);
        user.setEmailAddress(email);
        user.setCity(city);
        user.setDiplomat(diplomat);
        user = userRepo.save(user);

        Account account = new Account();
        account.setLogin(login);
        account.setPassword(password); // plain for now
        account.setUser(user);
        account.setRole(role);

        return accountRepo.save(account);
    }

    @Transactional
    public Account updateAccount(Long id,
                                 String name,
                                 String phone,
                                 String email,
                                 String city,
                                 String diplomat) {

        Account account = accountRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        User user = account.getUser();
        user.setName(name);
        user.setPhoneNumber(phone);
        user.setEmailAddress(email);
        user.setCity(city);
        user.setDiplomat(diplomat);

        userRepo.save(user);
        return accountRepo.save(account);
    }

    @Transactional
    public void deleteAccount(Long id) {
        Account account = accountRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        User user = account.getUser();
        accountRepo.delete(account);
        if (user != null) {
            userRepo.delete(user);
        }
    }
}
