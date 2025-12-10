package com.stageplatform.controller.auth;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.stageplatform.dto.DiplomaDTO;
import com.stageplatform.dto.DomainDTO;
import com.stageplatform.dto.RoleDTO;
import com.stageplatform.dto.auth.RegisterRequest;
import com.stageplatform.model.User;
import com.stageplatform.repository.domain.DomainRepository;
import com.stageplatform.repository.role.RoleRepository;
import com.stageplatform.service.auth.RegisterService;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class RegisterController {

    @Autowired
    private RegisterService registerService;
    
    @Autowired
    private DomainRepository domainRepository;
    
    @Autowired
    private RoleRepository roleRepository;

    @PostMapping("/register")
    public User register(@RequestBody RegisterRequest request) {
        return registerService.register(request);
    }
    
    // Endpoint pour récupérer les domaines
    @GetMapping("/domains")
    public ResponseEntity<List<DomainDTO>> getDomains() {
        List<DomainDTO> domains = domainRepository.findAll().stream()
            .map(domain -> new DomainDTO(domain.getId(), domain.getName(), null))
            .collect(Collectors.toList());
        return ResponseEntity.ok(domains);
    }
    
    // ✅ Endpoint pour l'INSCRIPTION PUBLIQUE (uniquement Étudiant et Entreprise)
    @GetMapping("/roles")
    public ResponseEntity<List<RoleDTO>> getRolesForRegistration() {
        System.out.println("🔵 GET /api/auth/roles - Récupération rôles pour inscription publique");
        List<RoleDTO> roles = roleRepository.findAll().stream()
            .filter(role -> {
                String roleName = role.getName().toUpperCase();
                // ✅ Exclure Admin et Unknown
                return !roleName.contains("ADMIN") && !roleName.contains("UNKNOWN");
            })
            .map(role -> {
                String displayName = role.getName().replace("ROLE_", "");
                displayName = displayName.substring(0, 1).toUpperCase() + 
                             displayName.substring(1).toLowerCase();
                return new RoleDTO(role.getId(), displayName);
            })
            .collect(Collectors.toList());
        System.out.println("✅ Rôles disponibles pour inscription: " + roles.size());
        roles.forEach(r -> System.out.println("   - " + r.getName() + " (ID: " + r.getId() + ")"));
        return ResponseEntity.ok(roles);
    }
    
    // Endpoint pour récupérer les diplômes
    @GetMapping("/diplomas")
    public ResponseEntity<List<DiplomaDTO>> getDiplomas() {
        List<DiplomaDTO> diplomas = new ArrayList<>();
        
        // Diplômes pour étudiants
        diplomas.add(new DiplomaDTO("Licence", "Licence", "student"));
        diplomas.add(new DiplomaDTO("Master", "Master", "student"));
        diplomas.add(new DiplomaDTO("Doctorat", "Doctorat", "student"));
        
        // Diplômes/Profils pour entreprises
        diplomas.add(new DiplomaDTO("Responsable RH", "Responsable RH", "entreprise"));
        diplomas.add(new DiplomaDTO("Responsable stages", "Responsable stages", "entreprise"));
        diplomas.add(new DiplomaDTO("Manager", "Manager", "entreprise"));
        diplomas.add(new DiplomaDTO("Directeur", "Directeur", "entreprise"));
        
        return ResponseEntity.ok(diplomas);
    }
}