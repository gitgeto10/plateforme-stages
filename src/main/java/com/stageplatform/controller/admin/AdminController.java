package com.stageplatform.controller.admin;

import com.stageplatform.dto.admin.*;
import com.stageplatform.dto.RoleDTO;
import com.stageplatform.controller.dto.AccountStatisticsDTO;
import com.stageplatform.service.admin.AdminAccountService;
import com.stageplatform.repository.role.RoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private AdminAccountService adminAccountService;
    
    @Autowired
    private RoleRepository roleRepository;

    // ========== STATISTIQUES ==========

    @GetMapping("/accounts/statistics")
    public ResponseEntity<AccountStatisticsDTO> getStatistics() {
        return ResponseEntity.ok(adminAccountService.getStatistics());
    }

    // ========== COMPTES ==========

    @GetMapping("/accounts")
    public ResponseEntity<List<AccountListDTO>> getAllAccounts() {
        return ResponseEntity.ok(adminAccountService.getAllAccounts());
    }

    @GetMapping("/accounts/active")
    public ResponseEntity<List<AccountListDTO>> getActiveAccounts() {
        return ResponseEntity.ok(adminAccountService.getActiveAccounts());
    }

    @GetMapping("/accounts/role/{roleName}")
    public ResponseEntity<List<AccountListDTO>> getAccountsByRole(@PathVariable String roleName) {
        return ResponseEntity.ok(adminAccountService.getAccountsByRole(roleName));
    }

    // ========== RÔLES (NOUVEAU) ==========
    
    /**
     * ✅ Endpoint pour récupérer TOUS les rôles (y compris Admin)
     * Accessible uniquement par les administrateurs
     */
    @GetMapping("/roles")
    public ResponseEntity<List<RoleDTO>> getAllRoles() {
        System.out.println("🔵 [AdminController] GET /api/admin/roles - Récupération de TOUS les rôles");
        List<RoleDTO> roles = roleRepository.findAll().stream()
            .map(role -> {
                String displayName = role.getName().replace("ROLE_", "");
                displayName = displayName.substring(0, 1).toUpperCase() + 
                             displayName.substring(1).toLowerCase();
                return new RoleDTO(role.getId(), displayName);
            })
            .collect(Collectors.toList());
        System.out.println("✅ [AdminController] Tous les rôles retournés: " + roles.size());
        return ResponseEntity.ok(roles);
    }

    // ========== UTILISATEURS ==========

    @GetMapping("/utilisateurs")
    public ResponseEntity<List<AccountListDTO>> getAllUsers() {
        return ResponseEntity.ok(adminAccountService.getAllAccounts());
    }

    @PostMapping("/utilisateurs")
    public ResponseEntity<SimpleAccountDto> createUser(@RequestBody CreateUserDto dto) {
        System.out.println("🔵 [AdminController] POST /api/admin/utilisateurs");
        System.out.println("📥 Données reçues du frontend:");
        System.out.println("   - name: " + dto.getName());
        System.out.println("   - email: " + dto.getEmail());
        System.out.println("   - login: " + dto.getLogin());
        System.out.println("   - role (string): " + dto.getRole());
        System.out.println("   - roleId (Long): " + dto.getRoleId());
        System.out.println("   - diplomat: " + dto.getDiplomat());
        System.out.println("   - phoneNumber: " + dto.getPhoneNumber());
        System.out.println("   - city: " + dto.getCity());
        System.out.println("   - domainId: " + dto.getDomainId());
        
        try {
            SimpleAccountDto result = adminAccountService.createUserWithAccount(dto);
            System.out.println("✅ [AdminController] Utilisateur créé avec succès");
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            System.err.println("❌ [AdminController] Erreur lors de la création:");
            System.err.println("   Message: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    @PutMapping("/utilisateurs/{id}")
    public ResponseEntity<SimpleAccountDto> updateUser(
            @PathVariable Long id, 
            @RequestBody UpdateUserDto dto) {
        System.out.println("🔵 [AdminController] PUT /api/admin/utilisateurs/" + id);
        System.out.println("📥 Données reçues du frontend:");
        System.out.println("   - name: " + dto.getName());
        System.out.println("   - email: " + dto.getEmail());
        System.out.println("   - login: " + dto.getLogin());
        System.out.println("   - role (string): " + dto.getRole());
        System.out.println("   - roleId (Long): " + dto.getRoleId());
        System.out.println("   - diplomat: " + dto.getDiplomat());
        System.out.println("   - phoneNumber: " + dto.getPhoneNumber());
        System.out.println("   - city: " + dto.getCity());
        System.out.println("   - domainId: " + dto.getDomainId());
        System.out.println("   - active: " + dto.getActive());
        
        try {
            SimpleAccountDto result = adminAccountService.updateUser(id, dto);
            System.out.println("✅ [AdminController] Utilisateur mis à jour avec succès");
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            System.err.println("❌ [AdminController] Erreur lors de la mise à jour:");
            System.err.println("   Message: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    @DeleteMapping("/utilisateurs/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        System.out.println("🔵 [AdminController] DELETE /api/admin/utilisateurs/" + id);
        
        try {
            adminAccountService.deleteUser(id);
            System.out.println("✅ [AdminController] Utilisateur supprimé avec succès");
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            System.err.println("❌ [AdminController] Erreur lors de la suppression:");
            System.err.println("   Message: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    // ========== ENTREPRISES ==========

    @GetMapping("/entreprises")
    public ResponseEntity<List<EnterpriseAdminDto>> getAllEnterprises() {
        return ResponseEntity.ok(adminAccountService.getAllEnterprises());
    }

    // ========== OFFRES ==========

    @GetMapping("/offres")
    public ResponseEntity<List<OfferAdminDto>> getAllOffers() {
        return ResponseEntity.ok(adminAccountService.getAllOffers());
    }
}