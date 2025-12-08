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
import java.util.Objects;
import java.time.LocalDateTime;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/candidature")
public class CandidatureController {

    private final CandidatureService candidatureService;
    private final Path rootLocation = Paths.get("uploads");

    @Autowired
    public CandidatureController(CandidatureService candidatureService) {
        this.candidatureService = candidatureService;
        
        // Créer le répertoire de téléchargement s'il n'existe pas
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
            
            // Conversion vers DTO pour la réponse
            CandidatureRequest response = new CandidatureRequest();
            response.setId(app.getId());
            response.setMessage(app.getMessage());
            response.setValidate(app.isValidate());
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
    public ResponseEntity<?> getCandidaturesByAccount(
            @PathVariable("accountId") Long accountId) {
        
        if (accountId == null) {
            return ResponseEntity.badRequest().build();
        }
            
        try {
            System.out.println("Recherche des candidatures pour le compte ID: " + accountId);
            
            List<Application> candidatures = candidatureService.getCandidaturesByAccountId(accountId);
            
            if (candidatures == null || candidatures.isEmpty()) {
                return ResponseEntity.ok(Collections.emptyList());
            }
            
            System.out.println("Nombre de candidatures trouvées: " + candidatures.size());
            
            // Conversion vers DTO pour la réponse
            List<CandidatureResponse> response = new ArrayList<>();
            for (Application app : candidatures) {
                try {
                    CandidatureResponse dto = new CandidatureResponse();
                    dto.setId(app.getId());
                    dto.setMessage(app.getMessage());
                    dto.setValidate(app.isValidate());
                    dto.setCvPath(app.getCvPath());
                    
                    if (app.getOffer() != null) {
                        dto.setOfferId(app.getOffer().getId_off());
                        dto.setOfferTitle(app.getOffer().getTitre()); // Utilisation du titre au lieu de la description
                        dto.setOfferDescription(app.getOffer().getDescription());
                        dto.setVille(app.getOffer().getVille());
                        dto.setDuree(app.getOffer().getDuree());
                        dto.setTypeStage(app.getOffer().getTypeStage());
                        dto.setRemuneration(app.getOffer().getRemuneration());
                        
                        // Ajout des informations de l'entreprise
                        if (app.getOffer().getCreator() != null) {
                            try {
                                // Essayer de charger l'utilisateur associé
                                User creatorUser = app.getOffer().getCreator().getUser();
                                if (creatorUser != null) {
                                    dto.setEntreprise(creatorUser.getName() != null ? 
                                        creatorUser.getName() : 
                                        app.getOffer().getCreator().getLogin());
                                    dto.setEmailContact(creatorUser.getEmailAddress());
                                    dto.setTelephone(creatorUser.getPhoneNumber());
                                } else {
                                    // Si l'utilisateur est null, utiliser le login du compte
                                    dto.setEntreprise(app.getOffer().getCreator().getLogin());
                                    dto.setEmailContact("Non disponible");
                                    dto.setTelephone("Non disponible");
                                }
                            } catch (jakarta.persistence.EntityNotFoundException ex) {
                                // Si l'utilisateur n'existe pas en base de données, utiliser le login du compte
                                System.err.println("Utilisateur associé au compte ID " + 
                                    app.getOffer().getCreator().getId_acc() + " n'existe pas en base");
                                dto.setEntreprise(app.getOffer().getCreator().getLogin());
                                dto.setEmailContact("Non disponible");
                                dto.setTelephone("Non disponible");
                            }
                        }
                        
                        System.out.println("Offre trouvée: " + app.getOffer().getTitre());
                    } else {
                        System.out.println("Aucune offre associée à la candidature ID: " + app.getId());
                    }
                    
                    if (app.getAccount() != null) {
                        dto.setAccountId(app.getAccount().getId_acc());
                        System.out.println("Compte associé: " + app.getAccount().getId_acc());
                    } else {
                        System.out.println("Aucun compte associé à la candidature ID: " + app.getId());
                    }
                    
                    // Utiliser la date actuelle comme date de création si non définie
                    dto.setCreatedAt(LocalDateTime.now());
                    response.add(dto);
                    
                } catch (Exception e) {
                    System.err.println("Erreur lors du traitement de la candidature ID: " + app.getId());
                    e.printStackTrace();
                    // Continuer avec les autres candidatures
                }
            }
                
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            System.err.println("Erreur lors de la récupération des candidatures :");
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur lors de la récupération des candidatures : " + e.getMessage() + ". Cause : " + (e.getCause() != null ? e.getCause().getMessage() : "Aucune cause disponible"));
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

    private CandidatureResponse convertirEnCandidatureResponse(Application application) {
        CandidatureResponse response = new CandidatureResponse();
        response.setId(application.getId());
        response.setMessage(application.getMessage());
        response.setValidate(application.isValidate());
        response.setCvPath(application.getCvPath());
        response.setOfferId(application.getOffer().getId_off());
        response.setAccountId(application.getAccount().getId_acc());
        // Ajoutez d'autres champs nécessaires
        return response;
    }
}
