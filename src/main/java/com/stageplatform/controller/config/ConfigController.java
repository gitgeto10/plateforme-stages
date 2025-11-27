package com.stageplatform.controller.config;

import java.util.HashMap;
import java.util.List;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.stageplatform.repository.domain.DomainRepository;
import com.stageplatform.repository.role.RoleRepository;

@RestController
@RequestMapping("/config")
@CrossOrigin(origins = "http://localhost:3000")
public class ConfigController {

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private DomainRepository domainRepository;

    // Rôles autorisés pour l'inscription (ETUDIANT et ENTREPRISE)
    @GetMapping("/roles/inscription")
    public List<Map<String, Object>> getInscriptionRoles() {
        return roleRepository.findAll().stream()
                .filter(r -> "ETUDIANT".equalsIgnoreCase(r.getName()) || "ENTREPRISE".equalsIgnoreCase(r.getName()))
                .map(r -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("id", r.getId_role());
                    map.put("name", r.getName());
                    return map;
                })
                .collect(Collectors.toList());
    }

    // Tous les domaines disponibles
    @GetMapping("/domains")
    public List<Map<String, Object>> getDomains() {
        return domainRepository.findAll().stream()
                .map(d -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("id", d.getId());
                    map.put("name", d.getName());
                    return map;
                })
                .collect(Collectors.toList());
    }
}
