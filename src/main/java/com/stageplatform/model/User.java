package com.stageplatform.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "user")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(name = "phone_number")
    private String phoneNumber;

    @Column(name = "email_address", unique = true, nullable = false)
    private String emailAddress;

    private String diplomat;
    private String city;
    

    // Relation : un user peut avoir plusieurs comptes
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Account> accounts;

    public User() {}

    public User(String name, String phoneNumber, String emailAddress, String diplomat, String city, String password, Role role) {
        this.name = name;
        this.phoneNumber = phoneNumber;
        this.emailAddress = emailAddress;
        this.diplomat = diplomat;
        this.city = city;

    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }

    // Alias pour la compatibilité
    public String getEmail() { return emailAddress; }
    public void setEmail(String email) { this.emailAddress = email; }
    
    public String getEmailAddress() { return emailAddress; }
    public void setEmailAddress(String emailAddress) { this.emailAddress = emailAddress; }

    public String getDiplomat() { return diplomat; }
    public void setDiplomat(String diplomat) { this.diplomat = diplomat; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    
    public List<Account> getAccounts() { return accounts; }
    public void setAccounts(List<Account> accounts) { this.accounts = accounts; }
    
    // Méthodes utilitaires
    public Account getAccount() {
        if (accounts != null && !accounts.isEmpty()) {
            return accounts.get(0); // Retourne le premier compte associé
        }
        return null;
    }
        // Méthode utilitaire pour récupérer le rôle via le premier compte
    public String getRoleName() {
        if (accounts != null && !accounts.isEmpty() && accounts.get(0).getRole() != null) {
            return accounts.get(0).getRole().getName();
        }
        return null;
    }
}
