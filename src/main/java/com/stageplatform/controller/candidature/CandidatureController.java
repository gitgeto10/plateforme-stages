package com.stageplatform.controller.candidature;

import com.stageplatform.dto.candidature.CandidatureRequest;
import com.stageplatform.dto.candidature.CandidatureResponse;
import com.stageplatform.model.Application;
import com.stageplatform.service.candidature.CandidatureService;
import com.stageplatform.repository.candidature.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/candidature")
@CrossOrigin(origins = "*")
public class CandidatureController {

    @Autowired
    private CandidatureService candidatureService;
    
    @Autowired
    private ApplicationRepository applicationRepository;
    
    private final Path rootLocation = Paths.get("uploads");

    @PostMapping("/postuler")
    public ResponseEntity<?> postuler(
            @RequestParam("message") String message,
            @RequestParam("accountId") Long accountId,
            @RequestParam("offerId") Long offerId,
            @RequestParam("cvFile") MultipartFile cvFile
    ) {
        try {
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
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur interne : " + e.getMessage());
        }
    }

    @GetMapping("/cv/{candidatureId}")
    public ResponseEntity<Resource> downloadCv(@PathVariable("candidatureId") Long candidatureId) {
        try {
            // Récupérer la candidature par son ID
            Application application = candidatureService.getCandidatureById(candidatureId);
            if (application == null || application.getCvPath() == null) {
                return ResponseEntity.notFound().build();
            }
            
            // Le chemin du CV est déjà un chemin absolu, donc on le convertit en Path
            Path file = Paths.get(application.getCvPath());
            Resource resource = new UrlResource(file.toUri());
            
            if (!resource.exists() || !resource.isReadable()) {
                return ResponseEntity.notFound().build();
            }
            
            // Déterminer le type MIME du fichier
            String contentType;
            try {
                contentType = Files.probeContentType(file);
            } catch (IOException e) {
                contentType = "application/octet-stream";
            }
            
            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .header(HttpHeaders.CONTENT_DISPOSITION, 
                            "attachment; filename=\"" + resource.getFilename() + "\"")
                    .body(resource);
                    
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    @GetMapping("/mes/{accountId}")
    public ResponseEntity<?> getCandidaturesByAccount(@PathVariable("accountId") Long accountId) {
        try {
            if (accountId == null) {
                return ResponseEntity.badRequest().body("L'ID du compte est requis");
            }
            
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
                        dto.setOfferTitle(app.getOffer().getDescription());
                        System.out.println("Offre trouvée: " + app.getOffer().getDescription());
                    } else {
                        System.out.println("Aucune offre associée à la candidature ID: " + app.getId());
                    }
                    
                    if (app.getAccount() != null) {
                        dto.setAccountId(app.getAccount().getId_acc());
                        System.out.println("Compte associé: " + app.getAccount().getId_acc());
                    } else {
                        System.out.println("Aucun compte associé à la candidature ID: " + app.getId());
                    }
                    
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
}
