package com.stageplatform.controller.candidature;

import com.stageplatform.dto.candidature.CandidatureRequest;
import com.stageplatform.dto.candidature.CandidatureResponse;
import com.stageplatform.model.Application;
import com.stageplatform.model.User;
import com.stageplatform.service.candidature.CandidatureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.time.LocalDateTime;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/candidature")
@CrossOrigin(origins = "http://localhost:3000")
public class CandidatureController {

    private final CandidatureService candidatureService;
    private final Path rootLocation = Paths.get("uploads");

    @Autowired
    public CandidatureController(CandidatureService candidatureService) {
        this.candidatureService = candidatureService;
        
        try {
            Files.createDirectories(rootLocation);
        } catch (IOException e) {
            throw new RuntimeException("Impossible de créer le répertoire de stockage", e);
        }
    }

    @PostMapping("/postuler")
    public ResponseEntity<CandidatureRequest> postuler(
            @RequestParam("message") String message,
            @RequestParam("accountId") Long accountId,
            @RequestParam("offerId") Long offerId,
            @RequestParam("cvFile") MultipartFile cvFile
    ) {
        try {
            if (cvFile == null || cvFile.isEmpty()) {
                return ResponseEntity.badRequest().build();
            }

            if (message == null || message.trim().isEmpty()) {
                return ResponseEntity.badRequest().build();
            }

            Application app = candidatureService.postuler(message, accountId, offerId, cvFile);
            
            CandidatureRequest response = new CandidatureRequest();
            response.setId(app.getId());
            response.setMessage(app.getMessage());
            response.setValidate(app.getValidate());
            response.setCvPath(app.getCvPath());
            response.setOfferId(app.getOffer().getId_off());
            response.setAccountId(app.getAccount().getId_acc());

            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/cv/{candidatureId}")
    public ResponseEntity<Resource> downloadCv(@PathVariable("candidatureId") Long candidatureId) {
        try {
            Application application = candidatureService.getCandidatureById(candidatureId);
            if (application == null || application.getCvPath() == null) {
                return ResponseEntity.notFound().build();
            }
            
            Path file = rootLocation.resolve(Paths.get(application.getCvPath()).getFileName())
                                 .normalize();
            Resource resource = new UrlResource(file.toUri());
            
            if (!resource.exists() || !resource.isReadable()) {
                return ResponseEntity.notFound().build();
            }
            
            String contentType = "application/octet-stream";
            try {
                contentType = Files.probeContentType(file);
                if (contentType == null) {
                    contentType = "application/octet-stream";
                }
            } catch (IOException ignored) {}
            
            String filename = file.getFileName().toString();
            
            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .header(HttpHeaders.CONTENT_DISPOSITION, 
                            "attachment; filename=\"" + filename + "\"")
                    .body(resource);
                    
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/mes/{accountId}")
    public ResponseEntity<?> getCandidaturesByAccount(@PathVariable("accountId") Long accountId) {
        
        if (accountId == null) {
            return ResponseEntity.badRequest().build();
        }
            
        try {
            System.out.println("🔍 Recherche des candidatures pour le compte ID: " + accountId);
            
            List<Application> candidatures = candidatureService.getCandidaturesByAccountId(accountId);
            
            if (candidatures == null || candidatures.isEmpty()) {
                return ResponseEntity.ok(Collections.emptyList());
            }
            
            System.out.println("📊 Nombre de candidatures trouvées: " + candidatures.size());
            
            List<CandidatureResponse> response = new ArrayList<>();
            for (Application app : candidatures) {
                try {
                    CandidatureResponse dto = new CandidatureResponse();
                    dto.setId(app.getId());
                    dto.setMessage(app.getMessage());
                    dto.setValidate(app.getValidate()); // Peut être null, true ou false
                    dto.setCvPath(app.getCvPath());
                    
                    System.out.println("📝 Candidature ID: " + app.getId() + ", validate: " + app.getValidate());
                    
                    if (app.getOffer() != null) {
                        dto.setOfferId(app.getOffer().getId_off());
                        dto.setOfferTitle(app.getOffer().getTitre());
                        dto.setOfferDescription(app.getOffer().getDescription());
                        dto.setVille(app.getOffer().getVille());
                        dto.setDuree(app.getOffer().getDuree());
                        dto.setTypeStage(app.getOffer().getTypeStage());
                        dto.setRemuneration(app.getOffer().getRemuneration());
                        
                        if (app.getOffer().getCreator() != null) {
                            try {
                                User creatorUser = app.getOffer().getCreator().getUser();
                                if (creatorUser != null) {
                                    dto.setEntreprise(creatorUser.getName() != null ? 
                                        creatorUser.getName() : 
                                        app.getOffer().getCreator().getLogin());
                                    dto.setEmailContact(creatorUser.getEmailAddress());
                                    dto.setTelephone(creatorUser.getPhoneNumber());
                                } else {
                                    dto.setEntreprise(app.getOffer().getCreator().getLogin());
                                    dto.setEmailContact("Non disponible");
                                    dto.setTelephone("Non disponible");
                                }
                            } catch (jakarta.persistence.EntityNotFoundException ex) {
                                dto.setEntreprise(app.getOffer().getCreator().getLogin());
                                dto.setEmailContact("Non disponible");
                                dto.setTelephone("Non disponible");
                            }
                        }
                    }
                    
                    if (app.getAccount() != null) {
                        dto.setAccountId(app.getAccount().getId_acc());
                    }
                    
                    dto.setCreatedAt(LocalDateTime.now());
                    response.add(dto);
                    
                } catch (Exception e) {
                    System.err.println("❌ Erreur lors du traitement de la candidature ID: " + app.getId());
                    e.printStackTrace();
                }
            }
                
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            System.err.println("❌ Erreur lors de la récupération des candidatures :");
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur lors de la récupération des candidatures : " + e.getMessage());
        }
    }
    
    @GetMapping("/etudiant/{etudiantId}/stages")
    public ResponseEntity<List<CandidatureResponse>> getStagesEtudiant(@PathVariable Long etudiantId) {
        try {
            List<Application> applications = candidatureService.getCandidaturesValideesParEtudiant(etudiantId);
            List<CandidatureResponse> reponses = applications.stream()
                .map(this::convertirEnCandidatureResponse)
                .collect(Collectors.toList());
            return ResponseEntity.ok(reponses);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    // ENDPOINTS POUR L'ENTREPRISE
    @GetMapping("/entreprise/{entrepriseId}")
    public ResponseEntity<?> getCandidaturesByEntreprise(@PathVariable("entrepriseId") Long entrepriseId) {
        
        if (entrepriseId == null) {
            return ResponseEntity.badRequest().body("ID entreprise manquant");
        }
            
        try {
            System.out.println("🔍 Recherche des candidatures pour l'entreprise ID: " + entrepriseId);
            
            List<Application> candidatures = candidatureService.getCandidaturesByEntrepriseId(entrepriseId);
            
            if (candidatures == null || candidatures.isEmpty()) {
                return ResponseEntity.ok(Collections.emptyList());
            }
            
            System.out.println("📊 Nombre de candidatures trouvées: " + candidatures.size());
            
            List<CandidatureResponse> response = new ArrayList<>();
            for (Application app : candidatures) {
                try {
                    CandidatureResponse dto = new CandidatureResponse();
                    dto.setId(app.getId());
                    dto.setMessage(app.getMessage());
                    dto.setValidate(app.getValidate());
                    dto.setCvPath(app.getCvPath());
                    dto.setCreatedAt(LocalDateTime.now());
                    
                    System.out.println("📝 Candidature ID: " + app.getId() + ", validate: " + app.getValidate());
                    
                    // Informations de l'offre
                    if (app.getOffer() != null) {
                        dto.setOfferId(app.getOffer().getId_off());
                        dto.setOfferTitle(app.getOffer().getTitre());
                        dto.setOfferDescription(app.getOffer().getDescription());
                        dto.setVille(app.getOffer().getVille());
                        dto.setDuree(app.getOffer().getDuree());
                        dto.setRemuneration(app.getOffer().getRemuneration());
                        dto.setTypeStage(app.getOffer().getTypeStage());
                    }
                    
                    // Informations de l'étudiant
                    if (app.getAccount() != null) {
                        dto.setAccountId(app.getAccount().getId_acc());
                        if (app.getAccount().getUser() != null) {
                            User etudiant = app.getAccount().getUser();
                            String fullName = etudiant.getName();
                            if (fullName != null && fullName.contains(" ")) {
                                String[] parts = fullName.split(" ", 2);
                                dto.setEtudiantPrenom(parts[0]);
                                dto.setEtudiantNom(parts.length > 1 ? parts[1] : "");
                            } else {
                                dto.setEtudiantNom(fullName != null ? fullName : "Non renseigné");
                                dto.setEtudiantPrenom("");
                            }
                            dto.setEtudiantEmail(etudiant.getEmailAddress());
                        } else {
                            dto.setEtudiantNom("Utilisateur non trouvé");
                            dto.setEtudiantPrenom("");
                            dto.setEtudiantEmail("Non disponible");
                        }
                    }
                    
                    response.add(dto);
                    
                } catch (Exception e) {
                    System.err.println("❌ Erreur lors du traitement de la candidature ID: " + app.getId());
                    e.printStackTrace();
                }
            }
                
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            System.err.println("❌ Erreur lors de la récupération des candidatures :");
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur: " + e.getMessage());
        }
    }
    
    /**
     * Accepter une candidature (validate = true)
     */
    @PutMapping("/entreprise/candidatures/{candidatureId}/accept")
    public ResponseEntity<?> accepterCandidature(@PathVariable Long candidatureId) {
        try {
            System.out.println("✅ Acceptation de la candidature ID: " + candidatureId);
            
            Application app = candidatureService.accepterCandidature(candidatureId);
            CandidatureResponse response = convertirEnCandidatureResponse(app);
            
            System.out.println("✅ Candidature acceptée avec succès - validate: " + response.getValidate());
            
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Erreur: " + e.getMessage());
        } catch (Exception e) {
            System.err.println("❌ Erreur lors de l'acceptation: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur: " + e.getMessage());
        }
    }
    
    /**
     * Refuser une candidature (validate = false)
     */
    @PutMapping("/entreprise/candidatures/{candidatureId}/reject")
    public ResponseEntity<?> refuserCandidature(@PathVariable Long candidatureId) {
        try {
            System.out.println("❌ Refus de la candidature ID: " + candidatureId);
            
            Application app = candidatureService.refuserCandidature(candidatureId);
            CandidatureResponse response = convertirEnCandidatureResponse(app);
            
            System.out.println("❌ Candidature refusée avec succès - validate: " + response.getValidate());
            
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Erreur: " + e.getMessage());
        } catch (Exception e) {
            System.err.println("❌ Erreur lors du refus: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur: " + e.getMessage());
        }
    }
    
    /**
     * Mise à jour générique du statut (pour compatibilité)
     */
    @PutMapping("/entreprise/candidatures/{candidatureId}/status")
    public ResponseEntity<?> updateCandidatureStatus(
            @PathVariable Long candidatureId,
            @RequestParam Boolean validate) {
        try {
            System.out.println("🔄 Mise à jour du statut - ID: " + candidatureId + ", validate: " + validate);
            
            Application app = candidatureService.updateCandidatureStatus(candidatureId, validate);
            CandidatureResponse response = convertirEnCandidatureResponse(app);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.err.println("❌ Erreur lors de la mise à jour: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur: " + e.getMessage());
        }
    }

    private CandidatureResponse convertirEnCandidatureResponse(Application application) {
        CandidatureResponse response = new CandidatureResponse();
        response.setId(application.getId());
        response.setMessage(application.getMessage());
        response.setValidate(application.getValidate());
        response.setCvPath(application.getCvPath());
        
        if (application.getOffer() != null) {
            response.setOfferId(application.getOffer().getId_off());
            response.setOfferTitle(application.getOffer().getTitre());
            response.setOfferDescription(application.getOffer().getDescription());
            response.setVille(application.getOffer().getVille());
            response.setDuree(application.getOffer().getDuree());
            response.setRemuneration(application.getOffer().getRemuneration());
            response.setTypeStage(application.getOffer().getTypeStage());
        }
        
        if (application.getAccount() != null) {
            response.setAccountId(application.getAccount().getId_acc());
            if (application.getAccount().getUser() != null) {
                User user = application.getAccount().getUser();
                String fullName = user.getName();
                if (fullName != null && fullName.contains(" ")) {
                    String[] parts = fullName.split(" ", 2);
                    response.setEtudiantPrenom(parts[0]);
                    response.setEtudiantNom(parts.length > 1 ? parts[1] : "");
                } else {
                    response.setEtudiantNom(fullName != null ? fullName : "");
                    response.setEtudiantPrenom("");
                }
                response.setEtudiantEmail(user.getEmailAddress());
            }
        }
        
        response.setCreatedAt(LocalDateTime.now());
        return response;
    }
}