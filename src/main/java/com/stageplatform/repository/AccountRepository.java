package com.stageplatform.repository;

import com.stageplatform.model.Account;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AccountRepository extends JpaRepository<Account, Long> {
    List<Account> findByRole_Name(String roleName);

    Optional<Account> findByLogin(String login);

    Optional<Account> findByUser_EmailAddress(String emailAddress);
}
