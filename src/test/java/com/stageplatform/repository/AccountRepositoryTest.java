package com.stageplatform.repository;

import com.stageplatform.model.Account;
import com.stageplatform.model.Role;
import com.stageplatform.repository.account.AccountRepository;  // ✅ Correct package
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@DisplayName("Tests du repository AccountRepository")
class AccountRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private AccountRepository accountRepository;

    @Test
    @DisplayName("Sauvegarder un compte")
    void testSaveAccount() {
        Account account = new Account();
        account.setLogin("test_user");
        account.setPassword("password123");
        account.setActive(true);

        Account saved = accountRepository.save(account);

       assertNotNull(saved.getId());
        assertEquals("test_user", saved.getLogin());
        assertTrue(saved.isActive());
    }

    @Test
    @DisplayName("Trouver un compte par login")
    void testFindByLogin() {
        Account account = new Account();
        account.setLogin("user_login");
        account.setPassword("pass");
        account.setActive(true);
        entityManager.persist(account);
        entityManager.flush();

        Optional<Account> found = accountRepository.findByLogin("user_login");

        assertTrue(found.isPresent());
        assertEquals("user_login", found.get().getLogin());
    }
       @Test
    @DisplayName("Vérifier l'existence d'un login")
    void testExistsByLogin() {
        Account account = new Account();
        account.setLogin("existing_user");
        account.setPassword("pass");
        account.setActive(true);
        entityManager.persist(account);
        entityManager.flush();

        boolean exists = accountRepository.existsByLogin("existing_user");
        boolean notExists = accountRepository.existsByLogin("non_existing_user");

        assertTrue(exists);
        assertFalse(notExists);
    }
      @Test
    @DisplayName("Trouver les comptes par rôle")
    void testFindByRoleName() {
        // Créer un rôle
        Role role = new Role();
        role.setName("ETUDIANT");
        entityManager.persist(role);

        // Créer un compte avec ce rôle
        Account account = new Account();
        account.setLogin("etudiant_test");
        account.setPassword("pass");
        account.setRole(role);
        account.setActive(true);
        entityManager.persist(account);
        entityManager.flush();

        var accounts = accountRepository.findByRoleName("ETUDIANT");

        assertFalse(accounts.isEmpty());
    }
}