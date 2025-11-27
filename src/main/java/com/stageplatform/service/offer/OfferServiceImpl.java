package com.stageplatform.service.offer;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stageplatform.dto.offer.OfferDTO;
import com.stageplatform.model.Account;
import com.stageplatform.model.Application;
import com.stageplatform.model.Domain;
import com.stageplatform.model.Offer;
import com.stageplatform.repository.account.AccountRepository;
import com.stageplatform.repository.domain.DomainRepository;
import com.stageplatform.repository.offer.OfferRepository;

@Service
public class OfferServiceImpl implements OfferService {

    @Autowired
    private OfferRepository offerRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private DomainRepository domainRepository;
    
    private OfferDTO toDto(Offer o) {
    OfferDTO dto = new OfferDTO();
    dto.setId_off(o.getId_off());
    dto.setDateOff(o.getDateOff());
    dto.setDateEnd(o.getDateEnd());
    dto.setTitre(o.getTitre());          
    dto.setDescription(o.getDescription());
    dto.setVille(o.getVille());
    dto.setDuree(o.getDuree());
    dto.setFiliere(o.getFiliere());
    dto.setCompetences(o.getCompetences());
    dto.setAdresse(o.getAdresse());
    dto.setRemuneration(o.getRemuneration());
    dto.setNombrePlaces(o.getNombrePlaces());
    dto.setTypeStage(o.getTypeStage());
    if (o.getCreator() != null) {
        dto.setCreatorId(o.getCreator().getId_acc());
    }
    if (o.getDomain() != null) {
        dto.setDomainId(o.getDomain().getId());
    }

    return dto;
}
    private Offer fromDto(OfferDTO dto, Offer target) {
    if (target == null) {
        target = new Offer();
    }

    target.setId_off(dto.getId_off());

 
    target.setDateOff(dto.getDateOff());
    target.setDateEnd(dto.getDateEnd());
    target.setTitre(dto.getTitre());
    target.setDescription(dto.getDescription());
    target.setVille(dto.getVille());
    target.setDuree(dto.getDuree());
    target.setFiliere(dto.getFiliere());
    target.setCompetences(dto.getCompetences());
    target.setAdresse(dto.getAdresse());
    target.setRemuneration(dto.getRemuneration());
    target.setNombrePlaces(dto.getNombrePlaces());
    target.setTypeStage(dto.getTypeStage());

    if (dto.getCreatorId() != null) {
        Account acc = accountRepository.findById(dto.getCreatorId())
                .orElseThrow(() -> new RuntimeException("Compte créateur introuvable"));
        target.setCreator(acc);
    } else {
        target.setCreator(null);
    }

    if (dto.getDomainId() != null) {
        Domain d = domainRepository.findById(dto.getDomainId())
                .orElseThrow(() -> new RuntimeException("Domaine introuvable"));
        target.setDomain(d);
    } else {
        target.setDomain(null);
    }

    return target;
}

    @Override
    public List<OfferDTO> getAllOffersDto() {
        return offerRepository.findAll()
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    public OfferDTO getOfferDtoById(Long id) {
        Offer o = offerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Offre introuvable"));
        return toDto(o);
    }

    @Override
    public List<OfferDTO> getOffersDtoByCreatorId(Long accountId) {
        return offerRepository.findByCreatorId(accountId)
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    public OfferDTO createOfferFromDto(OfferDTO dto) {
        Offer o = fromDto(dto, null);
        Offer saved = offerRepository.save(o);
        return toDto(saved);
    }

    @Override
    public OfferDTO updateOfferFromDto(Long id, OfferDTO dto) {
        Offer existing = offerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Offre introuvable"));
        Offer updated = fromDto(dto, existing);
        Offer saved = offerRepository.save(updated);
        return toDto(saved);
    }

    @Override
    public void deleteOffer(Long id) {
        offerRepository.deleteById(id);
    }

    @Override
    public List<Map<String, Object>> getInternshipsByCreatorId(Long accountId) {
        List<Map<String, Object>> internships = new ArrayList<>();

        // Fetch all offers created by this account
        List<Offer> creatorOffers = offerRepository.findByCreatorId(accountId);

        // For each offer, find all validated applications (internships)
        for (Offer offer : creatorOffers) {
            List<Application> applications = offer.getApplications();
            
            if (applications != null) {
                for (Application app : applications) {
                    // Only include validated/accepted applications
                    if (app.isValidate()) {
                        Map<String, Object> internship = buildInternshipMap(app);
                        internships.add(internship);
                    }
                }
            }
        }

        return internships;
    }

    private Map<String, Object> buildInternshipMap(Application application) {
        Offer offer = application.getOffer();
        Account studentAccount = application.getAccount();
        var studentUser = studentAccount.getUser();
        Domain domain = offer.getDomain();

        // Extract name and prenom from full name
        String fullName = studentUser.getName();
        String nom = "";
        String prenom = "";
        
        if (fullName != null && !fullName.isEmpty()) {
            String[] nameParts = fullName.split(" ", 2);
            nom = nameParts[0];
            prenom = nameParts.length > 1 ? nameParts[1] : "";
        }

        return Map.ofEntries(
            Map.entry("id", application.getId()),
            Map.entry("etudiant", Map.ofEntries(
                Map.entry("nom", nom),
                Map.entry("prenom", prenom),
                Map.entry("email", studentUser.getEmailAddress()),
                Map.entry("filiere", domain != null ? domain.getName() : "Non spécifié"),
                Map.entry("niveau", studentUser.getCity() != null ? studentUser.getCity() : "N/A")
            )),
            Map.entry("offre", Map.of("titre", offer.getTitre())),
            Map.entry("dateDebut", offer.getDateOff() != null ? offer.getDateOff().toString() : "N/A"),
            Map.entry("dateFin", offer.getDateEnd() != null ? offer.getDateEnd().toString() : "N/A"),
            Map.entry("statut", "En cours"),
            Map.entry("progression", 50)
        );
    }

    @Override
    public List<Map<String, Object>> getApplicationsByCreatorId(Long accountId) {
        List<Map<String, Object>> applications = new ArrayList<>();

        // Fetch all offers created by this account
        List<Offer> creatorOffers = offerRepository.findByCreatorId(accountId);

        // For each offer, get all applications (not just validated ones)
        for (Offer offer : creatorOffers) {
            List<Application> offerApplications = offer.getApplications();
            
            if (offerApplications != null) {
                for (Application app : offerApplications) {
                    Map<String, Object> appData = buildApplicationMap(app);
                    applications.add(appData);
                }
            }
        }

        return applications;
    }

    private Map<String, Object> buildApplicationMap(Application application) {
        Offer offer = application.getOffer();
        Account studentAccount = application.getAccount();
        var studentUser = studentAccount.getUser();
        Domain domain = offer.getDomain();

        // Extract name and prenom from full name
        String fullName = studentUser.getName();
        String nom = "";
        String prenom = "";
        
        if (fullName != null && !fullName.isEmpty()) {
            String[] nameParts = fullName.split(" ", 2);
            nom = nameParts[0];
            prenom = nameParts.length > 1 ? nameParts[1] : "";
        }

        // Map validate boolean to status
        String status = application.isValidate() ? "ACCEPTED" : "PENDING";

        return Map.ofEntries(
            Map.entry("id", application.getId()),
            Map.entry("etudiant", Map.ofEntries(
                Map.entry("nom", nom),
                Map.entry("prenom", prenom),
                Map.entry("email", studentUser.getEmailAddress()),
                Map.entry("filiere", domain != null ? domain.getName() : "Non spécifié"),
                Map.entry("niveau", studentUser.getCity() != null ? studentUser.getCity() : "N/A")
            )),
            Map.entry("offre", Map.ofEntries(
                Map.entry("titre", offer.getTitre()),
                Map.entry("id_off", offer.getId_off())
            )),
            Map.entry("status", status),
            Map.entry("message", application.getMessage() != null ? application.getMessage() : ""),
            Map.entry("cvPath", application.getCvPath() != null ? application.getCvPath() : ""),
            Map.entry("datePostulation", application.getId() != null ? "2025-11-27" : "N/A") // TODO: add createdAt to Application model
        );
    }
}