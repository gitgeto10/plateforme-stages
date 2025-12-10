package com.stageplatform.controller.offer;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Map;

import com.stageplatform.model.Account;
import com.stageplatform.model.Domain;
import com.stageplatform.model.Offer;

import com.stageplatform.repository.account.AccountRepository;
import com.stageplatform.repository.domain.DomainRepository;
import com.stageplatform.repository.offer.OfferRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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

    @Autowired
    private OfferRepository offerRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private DomainRepository domainRepository;

    @GetMapping
    public ResponseEntity<List<OfferDTO>> getAllOffers() {
        try {
            List<OfferDTO> offers = offerService.getAllOffersDto();
            return ResponseEntity.ok(offers);
        } catch (Exception e) {
            System.err.println("Erreur lors de la récupération des offres : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOfferById(@PathVariable("id") Long id) {
        try {
            OfferDTO offer = offerService.getOfferDtoById(id);
            if (offer == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Offre non trouvée avec l'ID : " + id);
            }
            return ResponseEntity.ok(offer);
        } catch (Exception e) {
            System.err.println("Erreur lors de la récupération de l'offre : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur lors de la récupération de l'offre");
        }
    }

    @GetMapping("/student/{studentId}/not-applied")
    public ResponseEntity<List<OfferDTO>> getNonAppliedOffersByStudent(@PathVariable("studentId") Long studentId) {
        try {
            List<OfferDTO> offers = offerService.getNonAppliedOffersByStudentId(studentId);
            return ResponseEntity.ok(offers);
        } catch (Exception e) {
            System.err.println("Erreur lors de la récupération des offres : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @GetMapping("/creator/{accountId}")
    public ResponseEntity<List<OfferDTO>> getOffersByCreator(@PathVariable("accountId") Long accountId) {
        try {
            List<OfferDTO> offers = offerService.getOffersDtoByCreatorId(accountId);
            return ResponseEntity.ok(offers);
        } catch (Exception e) {
            System.err.println("Erreur lors de la récupération des offres du créateur : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    @PostMapping
    public ResponseEntity<?> createOffer(@RequestBody Map<String, Object> offerData) {
        try {
            System.out.println("=== CRÉATION D'UNE NOUVELLE OFFRE ===");
            System.out.println("Données reçues : " + offerData);

            // Validation des champs obligatoires
            if (offerData.get("creatorId") == null) {
                return ResponseEntity.badRequest().body("L'ID du créateur est requis");
            }
            if (offerData.get("domainId") == null) {
                return ResponseEntity.badRequest().body("Le domaine est requis");
            }
            if (offerData.get("description") == null || offerData.get("description").toString().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("La description est requise");
            }
            if (offerData.get("duree") == null || offerData.get("duree").toString().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("La durée est requise");
            }

            // Création de l'offre
            Offer offer = new Offer();

            // Récupération et validation du créateur
            Long creatorId = Long.valueOf(offerData.get("creatorId").toString());
            Account creator = accountRepository.findById(creatorId)
                    .orElseThrow(() -> new IllegalArgumentException("Créateur non trouvé avec l'ID : " + creatorId));
            offer.setCreator(creator);
            System.out.println("✓ Créateur trouvé : " + (creator.getUser() != null ? creator.getUser().getEmailAddress() : creator.getLogin()));

            // Récupération et validation du domaine
            Long domainId = Long.valueOf(offerData.get("domainId").toString());
            Domain domain = domainRepository.findById(domainId)
                    .orElseThrow(() -> new IllegalArgumentException("Domaine non trouvé avec l'ID : " + domainId));
            offer.setDomain(domain);
            offer.setFiliere(domain.getName());
            System.out.println("✓ Domaine trouvé : " + domain.getName());

            // Champs de base
            offer.setTitre(offerData.get("titre") != null ? offerData.get("titre").toString() : null);
            offer.setDescription(offerData.get("description").toString());
            offer.setVille(offerData.get("ville") != null ? offerData.get("ville").toString() : null);
            offer.setDuree(offerData.get("duree").toString());
            offer.setCompetences(offerData.get("competences") != null ? offerData.get("competences").toString() : null);
            offer.setAdresse(offerData.get("adresse") != null ? offerData.get("adresse").toString() : null);
            offer.setRemuneration(offerData.get("remuneration") != null ? offerData.get("remuneration").toString() : null);
            offer.setTypeStage(offerData.get("typeStage") != null ? offerData.get("typeStage").toString() : "Stage obligatoire");
            offer.setEtat("en_attente");

            // Nombre de places
            if (offerData.get("nombrePlaces") != null) {
                offer.setNombrePlaces(Integer.valueOf(offerData.get("nombrePlaces").toString()));
            } else {
                offer.setNombrePlaces(1);
            }

            // Gestion des dates
            SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
            
            if (offerData.get("dateOff") != null && !offerData.get("dateOff").toString().isEmpty()) {
                try {
                    String dateOffStr = offerData.get("dateOff").toString();
                    Date dateOff = sdf.parse(dateOffStr);
                    offer.setDateOff(dateOff);
                    System.out.println("✓ Date de début parsée : " + dateOff);
                } catch (ParseException e) {
                    System.err.println("✗ Erreur parsing date début : " + e.getMessage());
                    return ResponseEntity.badRequest().body("Format de date de début invalide. Utilisez yyyy-MM-dd");
                }
            }

            if (offerData.get("dateEnd") != null && !offerData.get("dateEnd").toString().isEmpty()) {
                try {
                    String dateEndStr = offerData.get("dateEnd").toString();
                    Date dateEnd = sdf.parse(dateEndStr);
                    offer.setDateEnd(dateEnd);
                    System.out.println("✓ Date de fin parsée : " + dateEnd);
                } catch (ParseException e) {
                    System.err.println("✗ Erreur parsing date fin : " + e.getMessage());
                    return ResponseEntity.badRequest().body("Format de date de fin invalide. Utilisez yyyy-MM-dd");
                }
            }

            // Sauvegarde de l'offre
            Offer savedOffer = offerRepository.save(offer);
            System.out.println("✓ Offre sauvegardée avec l'ID : " + savedOffer.getId_off());

            // Conversion en DTO pour la réponse
            OfferDTO responseDto = convertToDto(savedOffer);

            return ResponseEntity.status(HttpStatus.CREATED).body(responseDto);

        } catch (IllegalArgumentException e) {
            // ✅ Gère à la fois IllegalArgumentException ET NumberFormatException
            System.err.println("✗ Erreur de validation : " + e.getMessage());
            return ResponseEntity.badRequest().body(e.getMessage());

        } catch (Exception e) {
            System.err.println("✗ Erreur lors de la création de l'offre : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Une erreur est survenue lors de la création de l'offre : " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateOffer(@PathVariable("id") Long id, @RequestBody Map<String, Object> offerData) {
        try {
            System.out.println("=== MISE À JOUR DE L'OFFRE " + id + " ===");
            System.out.println("Données reçues : " + offerData);

            Offer offer = offerRepository.findById(id)
                    .orElseThrow(() -> new IllegalArgumentException("Offre non trouvée avec l'ID : " + id));

            if (offerData.get("domainId") != null) {
                Long domainId = Long.valueOf(offerData.get("domainId").toString());
                Domain domain = domainRepository.findById(domainId)
                        .orElseThrow(() -> new IllegalArgumentException("Domaine non trouvé avec l'ID : " + domainId));
                offer.setDomain(domain);
                offer.setFiliere(domain.getName());
                System.out.println("✓ Domaine mis à jour : " + domain.getName());
            }

            if (offerData.get("titre") != null) offer.setTitre(offerData.get("titre").toString());
            if (offerData.get("description") != null) offer.setDescription(offerData.get("description").toString());
            if (offerData.get("ville") != null) offer.setVille(offerData.get("ville").toString());
            if (offerData.get("duree") != null) offer.setDuree(offerData.get("duree").toString());
            if (offerData.get("competences") != null) offer.setCompetences(offerData.get("competences").toString());
            if (offerData.get("adresse") != null) offer.setAdresse(offerData.get("adresse").toString());
            if (offerData.get("remuneration") != null) offer.setRemuneration(offerData.get("remuneration").toString());
            if (offerData.get("typeStage") != null) offer.setTypeStage(offerData.get("typeStage").toString());
            if (offerData.get("nombrePlaces") != null) offer.setNombrePlaces(Integer.valueOf(offerData.get("nombrePlaces").toString()));
            if (offerData.get("etat") != null) offer.setEtat(offerData.get("etat").toString());

            SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
            
            if (offerData.get("dateOff") != null && !offerData.get("dateOff").toString().isEmpty()) {
                try {
                    offer.setDateOff(sdf.parse(offerData.get("dateOff").toString()));
                } catch (ParseException e) {
                    return ResponseEntity.badRequest().body("Format de date de début invalide");
                }
            }

            if (offerData.get("dateEnd") != null && !offerData.get("dateEnd").toString().isEmpty()) {
                try {
                    offer.setDateEnd(sdf.parse(offerData.get("dateEnd").toString()));
                } catch (ParseException e) {
                    return ResponseEntity.badRequest().body("Format de date de fin invalide");
                }
            }

            Offer updatedOffer = offerRepository.save(offer);
            System.out.println("✓ Offre mise à jour : " + updatedOffer.getId_off());

            OfferDTO responseDto = convertToDto(updatedOffer);
            return ResponseEntity.ok(responseDto);

        } catch (IllegalArgumentException e) {
            System.err.println("✗ Erreur de validation : " + e.getMessage());
            return ResponseEntity.badRequest().body(e.getMessage());

        } catch (Exception e) {
            System.err.println("✗ Erreur lors de la mise à jour : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur lors de la mise à jour de l'offre: " + e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteOffer(@PathVariable("id") Long id) {
        try {
            System.out.println("=== SUPPRESSION DE L'OFFRE " + id + " ===");
            
            if (!offerRepository.existsById(id)) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body("Offre non trouvée avec l'ID : " + id);
            }

            offerService.deleteOffer(id);
            System.out.println("✓ Offre supprimée : " + id);
            
            return ResponseEntity.ok().body("Offre supprimée avec succès");

        } catch (Exception e) {
            System.err.println("✗ Erreur lors de la suppression : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur lors de la suppression de l'offre: " + e.getMessage());
        }
    }

    private OfferDTO convertToDto(Offer offer) {
        OfferDTO dto = new OfferDTO();
        dto.setId_off(offer.getId_off());
        dto.setTitre(offer.getTitre());
        dto.setDescription(offer.getDescription());
        dto.setVille(offer.getVille());
        dto.setDuree(offer.getDuree());
        dto.setFiliere(offer.getFiliere());
        dto.setCompetences(offer.getCompetences());
        dto.setAdresse(offer.getAdresse());
        dto.setRemuneration(offer.getRemuneration());
        dto.setNombrePlaces(offer.getNombrePlaces());
        dto.setTypeStage(offer.getTypeStage());
        dto.setEtat(offer.getEtat());
        dto.setDateOff(offer.getDateOff());
        dto.setDateEnd(offer.getDateEnd());

        if (offer.getCreator() != null) {
            dto.setCreatorId(offer.getCreator().getId());
        }
        if (offer.getDomain() != null) {
            dto.setDomainId(offer.getDomain().getId());
        }

        return dto;
    }
}

@RestController
@RequestMapping("/api/internships")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
class InternshipController {

    @Autowired
    private OfferService offerService;

    @GetMapping("/creator/{accountId}")
    public ResponseEntity<?> getInternshipsByCreator(@PathVariable("accountId") Long accountId) {
        try {
            List<Map<String, Object>> internships = offerService.getInternshipsByCreatorId(accountId);
            return ResponseEntity.ok(internships);
        } catch (Exception e) {
            System.err.println("Erreur lors de la récupération des stages : " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur lors de la récupération des stages");
        }
    }
}