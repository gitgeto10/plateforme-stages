package com.stageplatform.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "account")
public class Account {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_acc;

    private String login;
    private String password;

    private boolean blocked = false;

    // Plusieurs comptes appartiennent à un user
    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonBackReference  // évite la récursion User -> Account -> User
    private User user;

    // Plusieurs comptes appartiennent à un domaine
    @ManyToOne
    @JoinColumn(name = "domain_id")
    private Domain domain;

    // Plusieurs comptes ont un rôle
    @ManyToOne
    @JoinColumn(name = "role_id")
    private Role role;

    // Un compte peut créer plusieurs offres
    @OneToMany(mappedBy = "creator", cascade = CascadeType.ALL)
    private List<Offer> offers;

    // Un compte peut postuler à plusieurs offres
    @OneToMany(mappedBy = "account", cascade = CascadeType.ALL)
    private List<Application> applications;

    public Account() {}

    public Account(String login, String password) {
        this.login = login;
        this.password = password;
    }

    // Getters & Setters
    public Long getId_acc() { return id_acc; }
    public void setId_acc(Long id_acc) { this.id_acc = id_acc; }

    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Domain getDomain() { return domain; }
    public void setDomain(Domain domain) { this.domain = domain; }

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }

    public boolean isBlocked() { return blocked; } 
    public void setBlocked(boolean blocked) { this.blocked = blocked; }

    public List<Offer> getOffers() { return offers; }
    public void setOffers(List<Offer> offers) { this.offers = offers; }

    public List<Application> getApplications() { return applications; }
    public void setApplications(List<Application> applications) { this.applications = applications; }
}
