# Script de création automatique du module Admin
# Plateforme-Stages

Write-Host "=== Création du Module Admin ===" -ForegroundColor Green

# Créer les dossiers
Write-Host "Création des dossiers..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "src\main\java\com\stageplatform\dto\admin" | Out-Null

Write-Host "Dossiers créés ✓" -ForegroundColor Green

# ========== DTOs ==========

Write-Host "`nCréation des DTOs..." -ForegroundColor Yellow

# SimpleAccountDto.java
@'
package com.stageplatform.dto.admin;

public class SimpleAccountDto {
    private Long id;
    private String login;
    private String email;
    private String roleName;
    private Boolean active;
    private String userName;
    private String userEmail;
    private String diplomat;

    public SimpleAccountDto() {}

    public SimpleAccountDto(Long id, String login, String email, String roleName, Boolean active,
                           String userName, String userEmail, String diplomat) {
        this.id = id;
        this.login = login;
        this.email = email;
        this.roleName = roleName;
        this.active = active;
        this.userName = userName;
        this.userEmail = userEmail;
        this.diplomat = diplomat;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getRoleName() { return roleName; }
    public void setRoleName(String roleName) { this.roleName = roleName; }
    
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
    
    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }
    
    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }
    
    public String getDiplomat() { return diplomat; }
    public void setDiplomat(String diplomat) { this.diplomat = diplomat; }
}
'@ | Out-File -FilePath "src\main\java\com\stageplatform\dto\admin\SimpleAccountDto.java" -Encoding UTF8

# CreateUserDto.java
@'
package com.stageplatform.dto.admin;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CreateUserDto {
    
    @NotBlank(message = "Le nom est obligatoire")
    private String name;
    
    @NotBlank(message = "L'email est obligatoire")
    @Email(message = "Email invalide")
    private String email;
    
    @NotBlank(message = "Le mot de passe est obligatoire")
    @Size(min = 6, message = "Le mot de passe doit contenir au moins 6 caractères")
    private String password;
    
    @NotBlank(message = "Le rôle est obligatoire")
    private String role;
    
    private String diplomat;

    public CreateUserDto() {}

    public CreateUserDto(String name, String email, String password, String role, String diplomat) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.diplomat = diplomat;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    
    public String getDiplomat() { return diplomat; }
    public void setDiplomat(String diplomat) { this.diplomat = diplomat; }
}
'@ | Out-File -FilePath "src\main\java\com\stageplatform\dto\admin\CreateUserDto.java" -Encoding UTF8

# UpdateUserDto.java
@'
package com.stageplatform.dto.admin;

import jakarta.validation.constraints.Email;

public class UpdateUserDto {
    
    private String name;
    
    @Email(message = "Email invalide")
    private String email;
    
    private String password;
    
    private String role;
    
    private Boolean active;
    
    private String diplomat;

    public UpdateUserDto() {}

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    
    public Boolean getActive() { return active; }
    public void setActive(Boolean active) { this.active = active; }
    
    public String getDiplomat() { return diplomat; }
    public void setDiplomat(String diplomat) { this.diplomat = diplomat; }
}
'@ | Out-File -FilePath "src\main\java\com\stageplatform\dto\admin\UpdateUserDto.java" -Encoding UTF8

# EnterpriseAdminDto.java
@'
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
'@ | Out-File -FilePath "src\main\java\com\stageplatform\dto\admin\EnterpriseAdminDto.java" -Encoding UTF8

# OfferAdminDto.java
@'
package com.stageplatform.dto.admin;

import java.time.LocalDateTime;

public class OfferAdminDto {
    private Long id;
    private String title;
    private String entreprise;
    private String domaine;
    private String location;
    private String duration;
    private LocalDateTime createdAt;
    private Long nombreCandidatures;

    public OfferAdminDto() {}

    public OfferAdminDto(Long id, String title, String entreprise, String domaine, String location,
                        String duration, LocalDateTime createdAt, Long nombreCandidatures) {
        this.id = id;
        this.title = title;
        this.entreprise = entreprise;
        this.domaine = domaine;
        this.location = location;
        this.duration = duration;
        this.createdAt = createdAt;
        this.nombreCandidatures = nombreCandidatures;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getEntreprise() { return entreprise; }
    public void setEntreprise(String entreprise) { this.entreprise = entreprise; }
    
    public String getDomaine() { return domaine; }
    public void setDomaine(String domaine) { this.domaine = domaine; }
    
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    
    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public Long getNombreCandidatures() { return nombreCandidatures; }
    public void setNombreCandidatures(Long nombreCandidatures) { this.nombreCandidatures = nombreCandidatures; }
}
'@ | Out-File -FilePath "src\main\java\com\stageplatform\dto\admin\OfferAdminDto.java" -Encoding UTF8

Write-Host "DTOs créés ✓" -ForegroundColor Green

# ========== REPOSITORIES ==========

Write-Host "`nMise à jour des Repositories..." -ForegroundColor Yellow

# AccountRepository.java
@'
package com.stageplatform.repository.account;

import com.stageplatform.model.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AccountRepository extends JpaRepository<Account, Long> {
    
    Account findByLogin(String login);
    
    List<Account> findByRole_Name(String roleName);
    
    List<Account> findByActiveTrue();
    
    Optional<Account> findByEmail(String email);
}
'@ | Out-File -FilePath "src\main\java\com\stageplatform\repository\account\AccountRepository.java" -Encoding UTF8

# RoleRepository.java
@'
package com.stageplatform.repository.role;

import com.stageplatform.model.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {
    
    Optional<Role> findByName(String name);
}
'@ | Out-File -FilePath "src\main\java\com\stageplatform\repository\role\RoleRepository.java" -Encoding UTF8

# OfferRepository.java
@'
package com.stageplatform.repository.offer;

import com.stageplatform.model.Offer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OfferRepository extends JpaRepository<Offer, Long> {
    
    @Query("SELECT COUNT(o) FROM Offer o WHERE o.creator.id = :creatorId")
    long countByCreatorId(@Param("creatorId") Long creatorId);
    
    @Query("SELECT o FROM Offer o WHERE o.creator.id = :creatorId")
    List<Offer> findByCreatorId(@Param("creatorId") Long creatorId);
}
'@ | Out-File -FilePath "src\main\java\com\stageplatform\repository\offer\OfferRepository.java" -Encoding UTF8

Write-Host "Repositories mis à jour ✓" -ForegroundColor Green

Write-Host "`n=== DTOs et Repositories créés avec succès ! ===" -ForegroundColor Green
Write-Host "`nMaintenant, créez manuellement:" -ForegroundColor Yellow
Write-Host "  1. AdminAccountService.java" -ForegroundColor Cyan
Write-Host "  2. AdminController.java" -ForegroundColor Cyan
Write-Host "`nLe code sera fourni séparément pour éviter les erreurs PowerShell." -ForegroundColor Yellow