package com.stageplatform.dto.admin;

public class AccountListDTO {
    private Long id;
    private String login;
    private String email;
    private String roleName;
    private Long roleId;        // ✅ AJOUT
    private Long domainId;      // ✅ AJOUT
    private Boolean active;
    private String userName;
    private String userEmail;
    private String diplomat;    // ✅ AJOUT
    private String phoneNumber; // ✅ AJOUT
    private String city;        // ✅ AJOUT

    public AccountListDTO() {}

    public AccountListDTO(Long id, String login, String email, String roleName, Long roleId, 
                         Long domainId, Boolean active, String userName, String userEmail,
                         String diplomat, String phoneNumber, String city) {
        this.id = id;
        this.login = login;
        this.email = email;
        this.roleName = roleName;
        this.roleId = roleId;
        this.domainId = domainId;
        this.active = active;
        this.userName = userName;
        this.userEmail = userEmail;
        this.diplomat = diplomat;
        this.phoneNumber = phoneNumber;
        this.city = city;
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRoleName() { return roleName; }
    public void setRoleName(String roleName) { this.roleName = roleName; }

    public Long getRoleId() { return roleId; }
    public void setRoleId(Long roleId) { this.roleId = roleId; }

    public Long getDomainId() { return domainId; }
    public void setDomainId(Long domainId) { this.domainId = domainId; }

    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public String getDiplomat() { return diplomat; }
    public void setDiplomat(String diplomat) { this.diplomat = diplomat; }

    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
}