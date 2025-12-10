package com.stageplatform.dto.admin;

public class CreateUserDto {
    private String name;
    private String email;
    private String login;
    private String password;
    private String role; //Ceci est un String (nom du rôle)
    private Long roleId;  // Ajouter ceci pour l'ID
    private String diplomat;
    private String phoneNumber;
    private String city;
    private Long domainId;

    // Getters et Setters
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    //NOUVEAU
    public Long getRoleId() { return roleId; }
    public void setRoleId(Long roleId) { this.roleId = roleId; }

    public String getDiplomat() { return diplomat; }
    public void setDiplomat(String diplomat) { this.diplomat = diplomat; }

    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public Long getDomainId() { return domainId; }
    public void setDomainId(Long domainId) { this.domainId = domainId; }
}