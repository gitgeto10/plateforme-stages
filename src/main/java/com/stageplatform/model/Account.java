/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.stageplatform.model;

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

    // Relation : plusieurs comptes appartiennent à un seul user
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // Relation : plusieurs comptes peuvent avoir un rôle
    @ManyToOne
    @JoinColumn(name = "role_id")
    private Role role;

    // Relation : un compte peut créer plusieurs offres
    @OneToMany(mappedBy = "creator", cascade = CascadeType.ALL)
    private List<Offer> offers;

    // Relation : un compte peut postuler à plusieurs offres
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

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }

    public List<Offer> getOffers() { return offers; }
    public void setOffers(List<Offer> offers) { this.offers = offers; }

    public List<Application> getApplications() { return applications; }
    public void setApplications(List<Application> applications) { this.applications = applications; }
}
