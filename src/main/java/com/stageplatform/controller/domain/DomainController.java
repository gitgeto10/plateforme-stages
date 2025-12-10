package com.stageplatform.controller.domain;

import com.stageplatform.model.Domain;
import com.stageplatform.repository.domain.DomainRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors;

/**
 * Contrôleur REST pour la gestion des domaines
 */
@RestController
@RequestMapping("/api/domains")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class DomainController {

    @Autowired
    private DomainRepository domainRepository;

    /**
     * Récupère tous les domaines (sans références circulaires)
     * @return Liste simplifiée des domaines
     */
    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAllDomains() {
        try {
            System.out.println("=== RÉCUPÉRATION DE TOUS LES DOMAINES ===");
            
            List<Domain> domains = domainRepository.findAll();
            
            // Conversion en Map simple pour éviter les références circulaires
            List<Map<String, Object>> simpleDomains = domains.stream()
                .map(domain -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("id", domain.getId());
                    map.put("name", domain.getName());
                    map.put("description", domain.getDescription());
                    return map;
                })
                .collect(Collectors.toList());
            
            System.out.println("✓ Domaines récupérés : " + simpleDomains.size());
            System.out.println("Domaines : " + simpleDomains);
            
            return ResponseEntity.ok(simpleDomains);
            
        } catch (Exception e) {
            System.err.println("✗ Erreur lors de la récupération des domaines : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    /**
     * Récupère un domaine par son ID
     * @param id ID du domaine
     * @return Domaine simplifié
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getDomainById(@PathVariable("id") Long id) {
        try {
            System.out.println("=== RÉCUPÉRATION DU DOMAINE " + id + " ===");
            
            Domain domain = domainRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Domaine non trouvé avec l'ID : " + id));
            
            Map<String, Object> map = new HashMap<>();
            map.put("id", domain.getId());
            map.put("name", domain.getName());
            map.put("description", domain.getDescription());
            
            System.out.println("✓ Domaine trouvé : " + domain.getName());
            return ResponseEntity.ok(map);
            
        } catch (RuntimeException e) {
            System.err.println("✗ " + e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body("Domaine non trouvé avec l'ID : " + id);
                
        } catch (Exception e) {
            System.err.println("✗ Erreur lors de la récupération du domaine : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Erreur lors de la récupération du domaine");
        }
    }

    /**
     * Crée un nouveau domaine
     * @param domain Données du domaine
     * @return Domaine créé
     */
    @PostMapping
    public ResponseEntity<?> createDomain(@RequestBody Domain domain) {
        try {
            System.out.println("=== CRÉATION D'UN NOUVEAU DOMAINE ===");
            System.out.println("Données reçues : " + domain.getName());
            
            // Validation
            if (domain.getName() == null || domain.getName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Le nom du domaine est requis");
            }
            
            // Sauvegarde
            Domain savedDomain = domainRepository.save(domain);
            System.out.println("✓ Domaine créé avec l'ID : " + savedDomain.getId());
            
            // Conversion en Map
            Map<String, Object> map = new HashMap<>();
            map.put("id", savedDomain.getId());
            map.put("name", savedDomain.getName());
            map.put("description", savedDomain.getDescription());
            
            return ResponseEntity.status(HttpStatus.CREATED).body(map);
            
        } catch (Exception e) {
            System.err.println("✗ Erreur lors de la création du domaine : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Erreur lors de la création du domaine : " + e.getMessage());
        }
    }

    /**
     * Met à jour un domaine existant
     * @param id ID du domaine
     * @param domainDetails Nouvelles données
     * @return Domaine mis à jour
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateDomain(@PathVariable("id") Long id, @RequestBody Domain domainDetails) {
        try {
            System.out.println("=== MISE À JOUR DU DOMAINE " + id + " ===");
            
            Domain domain = domainRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Domaine non trouvé avec l'ID : " + id));
            
            // Mise à jour des champs
            if (domainDetails.getName() != null && !domainDetails.getName().trim().isEmpty()) {
                domain.setName(domainDetails.getName());
            }
            if (domainDetails.getDescription() != null) {
                domain.setDescription(domainDetails.getDescription());
            }
            
            // Sauvegarde
            Domain updatedDomain = domainRepository.save(domain);
            System.out.println("✓ Domaine mis à jour : " + updatedDomain.getName());
            
            // Conversion en Map
            Map<String, Object> map = new HashMap<>();
            map.put("id", updatedDomain.getId());
            map.put("name", updatedDomain.getName());
            map.put("description", updatedDomain.getDescription());
            
            return ResponseEntity.ok(map);
            
        } catch (RuntimeException e) {
            System.err.println("✗ " + e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
            
        } catch (Exception e) {
            System.err.println("✗ Erreur lors de la mise à jour du domaine : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Erreur lors de la mise à jour du domaine : " + e.getMessage());
        }
    }

    /**
     * Supprime un domaine
     * @param id ID du domaine à supprimer
     * @return Message de confirmation
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDomain(@PathVariable("id") Long id) {
        try {
            System.out.println("=== SUPPRESSION DU DOMAINE " + id + " ===");
            
            if (!domainRepository.existsById(id)) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Domaine non trouvé avec l'ID : " + id);
            }
            
            domainRepository.deleteById(id);
            System.out.println("✓ Domaine supprimé : " + id);
            
            return ResponseEntity.ok().body("Domaine supprimé avec succès");
            
        } catch (Exception e) {
            System.err.println("✗ Erreur lors de la suppression du domaine : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Erreur lors de la suppression du domaine : " + e.getMessage());
        }
    }

    /**
     * Compte le nombre total de domaines
     * @return Nombre de domaines
     */
    @GetMapping("/count")
    public ResponseEntity<Map<String, Long>> countDomains() {
        try {
            long count = domainRepository.count();
            System.out.println("✓ Nombre de domaines : " + count);
            
            Map<String, Long> response = new HashMap<>();
            response.put("count", count);
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            System.err.println("✗ Erreur lors du comptage des domaines : " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    /**
     * Recherche des domaines par nom (partiel)
     * @param name Nom ou partie du nom
     * @return Liste des domaines correspondants
     */
    @GetMapping("/search")
    public ResponseEntity<List<Map<String, Object>>> searchDomains(@RequestParam("name") String name) {
        try {
            System.out.println("=== RECHERCHE DE DOMAINES : " + name + " ===");
            
            List<Domain> domains = domainRepository.findAll().stream()
                .filter(d -> d.getName().toLowerCase().contains(name.toLowerCase()))
                .collect(Collectors.toList());
            
            List<Map<String, Object>> simpleDomains = domains.stream()
                .map(domain -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("id", domain.getId());
                    map.put("name", domain.getName());
                    map.put("description", domain.getDescription());
                    return map;
                })
                .collect(Collectors.toList());
            
            System.out.println("✓ Domaines trouvés : " + simpleDomains.size());
            return ResponseEntity.ok(simpleDomains);
            
        } catch (Exception e) {
            System.err.println("✗ Erreur lors de la recherche : " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
}