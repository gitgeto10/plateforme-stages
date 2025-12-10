// filepath: src/main/java/com/stageplatform/dto/admin/EnterpriseAdminDto.java
package com.stageplatform.dto.admin;

public class EnterpriseAdminDto {
    private Long accountId;
    private String nom;
    private String email;
    private Boolean active;
    private Long nombreOffres;
    private Long nombreCandidatures;

    public EnterpriseAdminDto() {}

    public EnterpriseAdminDto(Long accountId, String nom, String email, Boolean active,
                             Long nombreOffres, Long nombreCandidatures) {
        this.accountId = accountId;
        this.nom = nom;
        this.email = email;
        this.active = active;
        this.nombreOffres = nombreOffres;
        this.nombreCandidatures = nombreCandidatures;
    }

    public Long getAccountId() { return accountId; }
    public void setAccountId(Long accountId) { this.accountId = accountId; }
    
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
    
    public Long getNombreOffres() { return nombreOffres; }
    public void setNombreOffres(Long nombreOffres) { this.nombreOffres = nombreOffres; }
    
    public Long getNombreCandidatures() { return nombreCandidatures; }
    public void setNombreCandidatures(Long nombreCandidatures) { this.nombreCandidatures = nombreCandidatures; }
}