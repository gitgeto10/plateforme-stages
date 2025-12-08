package com.stageplatform.controller.entreprise;

import com.stageplatform.service.offer.OfferService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/entreprise")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class EntrepriseCandidatureController {

    @Autowired
    private OfferService offerService;
    @GetMapping("/candidatures")
    public ResponseEntity<?> getCandidaturesForEntreprise() {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth == null || auth.getPrincipal() == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Non authentifié");
            }
            Long accountId = (Long) auth.getPrincipal();
            List<Map<String, Object>> candidatures = offerService.getApplicationsByCreatorId(accountId);
            return ResponseEntity.ok(candidatures);
        } catch (IllegalArgumentException iae) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Compte introuvable");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Erreur lors de la récupération des candidatures");
        }
    }

    @PutMapping("/candidatures/{applicationId}/status")
    public ResponseEntity<?> updateCandidatureStatus(
            @PathVariable("applicationId") Long applicationId,
            @RequestParam("validate") boolean validate) {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth == null || auth.getPrincipal() == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Non authentifié");
            }
            Long accountId = (Long) auth.getPrincipal();
            boolean updated = offerService.updateApplicationStatusByOwner(applicationId, validate, accountId);
            if (updated) {
                return ResponseEntity.ok("Statut de la candidature mis à jour avec succès");
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Échec de la mise à jour du statut de la candidature");
            }
        } catch (IllegalArgumentException iae) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Non autorisé ou ressource introuvable");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Erreur lors de la mise à jour du statut");
        }
    }

    @GetMapping("/stages")
    public ResponseEntity<?> getStagesEnCours() {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth == null || auth.getPrincipal() == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Non authentifié");
            }
            Long accountId = (Long) auth.getPrincipal();
            List<Map<String, Object>> stages = offerService.getInternshipsByCreatorId(accountId);
            return ResponseEntity.ok(stages);
        } catch (IllegalArgumentException iae) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Compte introuvable");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Erreur lors de la récupération des stages en cours");
        }
    }
}
