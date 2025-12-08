package com.stageplatform.controller.offer;

import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import com.stageplatform.dto.offer.OfferDTO;
import com.stageplatform.service.offer.OfferService;

/**
 * Contrôleur pour la gestion des offres de stage
 */
@RestController
@RequestMapping("/api/offers")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class OfferController {

    @Autowired
    private OfferService offerService;

    // GET ALL (renvoie DTO)
    @GetMapping
    public List<OfferDTO> getAllOffers() {
        return offerService.getAllOffersDto();
    }

    // GET BY ID (DTO)
    @GetMapping("/{id}")
    public OfferDTO getOfferById(@PathVariable("id") Long id) {
        return offerService.getOfferDtoById(id);
    }
    
    // GET OFFERS NOT APPLIED BY STUDENT
    @GetMapping("/student/{studentId}/not-applied")
    public List<OfferDTO> getNonAppliedOffersByStudent(@PathVariable("studentId") Long studentId) {
        return offerService.getNonAppliedOffersByStudentId(studentId);
    }

    // GET BY CREATOR (DTO)
    @GetMapping("/creator/{accountId}")
    public List<OfferDTO> getOffersByCreator(@PathVariable("accountId") Long accountId) {
        return offerService.getOffersDtoByCreatorId(accountId);
    }

    /**
     * Crée une nouvelle offre de stage
     * @param requestData données de l'offre à créer
     * @return ResponseEntity contenant l'offre créée ou un message d'erreur
     */
    @PostMapping
    @CrossOrigin(origins = "http://localhost:3000", methods = RequestMethod.POST, allowCredentials = "true")
    public ResponseEntity<?> createOffer(@RequestBody Map<String, Object> requestData) {
        try {
            // Conversion de la Map en OfferDTO
            ObjectMapper objectMapper = new ObjectMapper();
            OfferDTO dto = objectMapper.convertValue(requestData, OfferDTO.class);
            
            // Log des données reçues pour le débogage
            System.out.println("Données brutes reçues : " + requestData);
            System.out.println("Données converties en DTO : " + dto);
            
            // Log des dates reçues
            System.out.println("Date de début reçue : " + dto.getDateOff());
            System.out.println("Date de fin reçue : " + dto.getDateEnd());
            
            // Validation des champs obligatoires
            if (dto.getCreatorId() == null) {
                return ResponseEntity.badRequest().body("L'ID du créateur est requis");
            }
            if (dto.getDomainId() == null) {
                return ResponseEntity.badRequest().body("Le domaine est requis");
            }
            if (dto.getDateOff() == null) {
                return ResponseEntity.badRequest().body("La date de début est requise");
            }
            
            // Création de l'offre via le service
            OfferDTO created = offerService.createOfferFromDto(dto);
            
            // Log de confirmation
            System.out.println("Offre créée avec succès : " + created.getId_off());
            
            // Retour de la réponse avec l'offre créée
            return new ResponseEntity<>(created, HttpStatus.CREATED);
            
        } catch (IllegalArgumentException e) {
            // Gestion des erreurs de validation
            System.err.println("Erreur de validation : " + e.getMessage());
            return ResponseEntity.badRequest().body(e.getMessage());
            
        } catch (Exception e) {
            // Gestion des autres erreurs
            System.err.println("Erreur lors de la création de l'offre : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Une erreur est survenue lors de la création de l'offre : " + e.getMessage());
        }
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<?> updateOffer(@PathVariable("id") Long id, @RequestBody OfferDTO dto) {
        try {
            OfferDTO updated = offerService.updateOfferFromDto(id, dto);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur lors de la mise à jour de l'offre: " + e.getMessage());
        }
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void deleteOffer(@PathVariable("id") Long id) {
        offerService.deleteOffer(id);
    }
}

// Nested RestController for internships at /api/internships path
@RestController
@RequestMapping("/api/internships")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
class InternshipController {

    @Autowired
    private OfferService offerService;

    @GetMapping("/creator/{accountId}")
    public List<Map<String, Object>> getInternshipsByCreator(@PathVariable("accountId") Long accountId) {
        return offerService.getInternshipsByCreatorId(accountId);
    }
}

// Nested RestController for applications/candidatures at /api/entreprise/candidatures path
// ApplicationController removed — use `EntrepriseCandidatureController` for entreprise endpoints