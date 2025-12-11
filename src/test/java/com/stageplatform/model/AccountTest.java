package com.stageplatform.model;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import static org.junit.jupiter.api.Assertions.*;

@DisplayName("Tests du modèle Account")
class AccountTest {
    
    @Test
    @DisplayName("Créer un compte avec login et rôle")
    void testAccountCreation() {
        // Given
        Role role = new Role();
        role.setId(1L);
        role.setName("ETUDIANT");
        
        // When
        Account account = new Account();
        account.setId(1L);
        account.setLogin("testuser");
        account.setPassword("password123");
        account.setRole(role);
        account.setActive(true);
        
        // Then
        assertEquals(1L, account.getId());
        assertEquals(1L, account.getId_acc()); // Test rétrocompatibilité
        assertEquals("testuser", account.getLogin());
        assertEquals("password123", account.getPassword());
        assertTrue(account.isActive());
        assertEquals(role, account.getRole());
        assertEquals("ETUDIANT", account.getRole().getName());
    }
    
    @Test
    @DisplayName("Créer un compte avec le constructeur")
    void testAccountConstructor() {
        // Given
        Role role = new Role();
        role.setId(2L);
        role.setName("ENTREPRISE");
        
        // When
        Account account = new Account("entreprise1", "pass456", role);
        
        // Then
        assertNotNull(account);
        assertEquals("entreprise1", account.getLogin());
        assertEquals("pass456", account.getPassword());
        assertEquals(role, account.getRole());
    }
    
    @Test
    @DisplayName("Tester les relations avec User")
    void testAccountUserRelation() {
        // Given
        Account account = new Account();
        User user = new User();
        user.setId(1L);
        user.setName("John Doe");
        
        // When
        account.setUser(user);
        
        // Then
        assertNotNull(account.getUser());
        assertEquals("John Doe", account.getUser().getName());
    }
    
    @Test
    @DisplayName("Tester les relations avec Domain")
    void testAccountDomainRelation() {
        // Given
        Account account = new Account();
        Domain domain = new Domain();
        domain.setId(1L);
        domain.setName("Informatique");
        
        // When
        account.setDomain(domain);
        
        // Then
        assertNotNull(account.getDomain());
        assertEquals("Informatique", account.getDomain().getName());
    }
    
    @Test
    @DisplayName("Account est actif par défaut")
    void testAccountActiveByDefault() {
        // When
        Account account = new Account();
        
        // Then
        assertTrue(account.isActive());
    }
}