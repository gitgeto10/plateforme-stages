package com.stageplatform.controller.dto;

/**
 * DTO pour la liste des comptes utilisateurs
 * Utilisé par l'interface d'administration
 */
public class AccountListDTO {
    
    private Long id;
    private String login;
    private String email;
    private String roleName;
    private Boolean active;
    private String userName;
    private String userEmail;

    // Constructeur par défaut
    public AccountListDTO() {
    }

    // Constructeur avec tous les paramètres
    public AccountListDTO(Long id, String login, String email, String roleName, 
                         Boolean active, String userName, String userEmail) {
        this.id = id;
        this.login = login;
        this.email = email;
        this.roleName = roleName;
        this.active = active;
        this.userName = userName;
        this.userEmail = userEmail;
    }

    // Getters et Setters
    
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getLogin() {
        return login;
    }

    public void setLogin(String login) {
        this.login = login;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRoleName() {
        return roleName;
    }

    public void setRoleName(String roleName) {
        this.roleName = roleName;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    @Override
    public String toString() {
        return "AccountListDTO{" +
                "id=" + id +
                ", login='" + login + '\'' +
                ", email='" + email + '\'' +
                ", roleName='" + roleName + '\'' +
                ", active=" + active +
                ", userName='" + userName + '\'' +
                ", userEmail='" + userEmail + '\'' +
                '}';
    }
}