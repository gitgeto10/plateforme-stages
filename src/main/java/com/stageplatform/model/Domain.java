package com.stageplatform.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "domain")
public class Domain {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;
    
    private String description;
    private String password;

    // Un domaine contient plusieurs comptes
    @OneToMany(mappedBy = "domain", cascade = CascadeType.ALL)
    private List<Account> accounts;

    // Un domaine concerne plusieurs offres
    @OneToMany(mappedBy = "domain", cascade = CascadeType.ALL)
    private List<Offer> offers;

    // Constructeurs
    public Domain() {}

    public Domain(String name, String description, String password) {
        this.name = name;
        this.description = description;
        this.password = password;
    }

    // Getters et setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public List<Account> getAccounts() {
        return accounts;
    }

    public void setAccounts(List<Account> accounts) {
        this.accounts = accounts;
    }

    public List<Offer> getOffers() {
        return offers;
    }

    public void setOffers(List<Offer> offers) {
        this.offers = offers;
    }
}
