package com.stageplatform.service.offer;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.stageplatform.dto.offer.OfferDTO;
import com.stageplatform.model.Account;
import com.stageplatform.model.Application;
import com.stageplatform.model.Domain;
import com.stageplatform.model.Offer;
import com.stageplatform.model.User;
import com.stageplatform.repository.account.AccountRepository;
import com.stageplatform.repository.candidature.ApplicationRepository;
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
    
    @Autowired
    private ApplicationRepository applicationRepository;

    // ========== HELPER METHOD ==========
    
    private String getEmailFromAccount(Account account) {
        if (account == null || account.getUser() == null) {
            return null;
        }
        return account.getUser().getEmailAddress();
    }

    // ========== DTO MAPPING ==========

    private OfferDTO toDto(Offer o) {
        OfferDTO dto = new OfferDTO();
        dto.setId_off(o.getId_off());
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
        dto.setDateOff(o.getDateOff());
        dto.setDateEnd(o.getDateEnd());
        
        if (o.getCreator() != null) {
            dto.setCreatorId(o.getCreator().getId_acc());
        }
        
        if (o.getDomain() != null) {
            dto.setDomainId(o.getDomain().getId());
        }
        
        dto.setEtat(o.getEtat());
        return dto;
    }
    
    private Offer fromDto(OfferDTO dto, Offer target) {
        if (target == null) {
            target = new Offer();
        }

        target.setId_off(dto.getId_off());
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
        target.setDateOff(dto.getDateOff());
        target.setDateEnd(dto.getDateEnd());
        
        if (dto.getCreatorId() != null) {
            Account creator = accountRepository.findById(dto.getCreatorId())
                .orElseThrow(() -> new IllegalArgumentException("Créateur non trouvé avec l'ID: " + dto.getCreatorId()));
            target.setCreator(creator);
        }
        
        if (dto.getDomainId() != null) {
            Domain domain = domainRepository.findById(dto.getDomainId())
                .orElseThrow(() -> new IllegalArgumentException("Domaine non trouvé avec l'ID: " + dto.getDomainId()));
            target.setDomain(domain);
        }
        
        if (dto.getEtat() == null || dto.getEtat().isEmpty()) {
            target.setEtat("en_attente");
        } else {
            target.setEtat(dto.getEtat());
        }
        
        return target;
    }

    // ========== CRUD OPERATIONS ==========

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
    @Transactional
    public OfferDTO createOfferFromDto(OfferDTO dto) {
        if (dto.getTitre() == null || dto.getTitre().trim().isEmpty()) {
            throw new IllegalArgumentException("Le titre est obligatoire");
        }
        
        if (dto.getCreatorId() == null) {
            throw new IllegalArgumentException("L'ID du créateur est requis");
        }
        
        Account creator = accountRepository.findById(dto.getCreatorId())
            .orElseThrow(() -> new IllegalArgumentException("Créateur non trouvé avec l'ID: " + dto.getCreatorId()));
        
        if (dto.getDomainId() != null) {
            domainRepository.findById(dto.getDomainId())
                .orElseThrow(() -> new IllegalArgumentException("Domaine non trouvé avec l'ID: " + dto.getDomainId()));
        }
        
        Offer offer = fromDto(dto, null);
        
        if (offer.getEtat() == null || offer.getEtat().trim().isEmpty()) {
            offer.setEtat("en_attente");
        }
        
        Offer savedOffer = offerRepository.save(offer);
        return toDto(savedOffer);
    }
    
    @Override
    @Transactional
    public OfferDTO updateOfferFromDto(Long id, OfferDTO dto) {
        if (id == null) {
            throw new IllegalArgumentException("L'ID de l'offre ne peut pas être nul");
        }
        
        Offer existingOffer = offerRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Offre non trouvée avec l'ID: " + id));
        
        if (dto.getDomainId() != null) {
            domainRepository.findById(dto.getDomainId())
                .orElseThrow(() -> new IllegalArgumentException("Domaine non trouvé avec l'ID: " + dto.getDomainId()));
        }
        
        Offer updatedOffer = fromDto(dto, existingOffer);
        
        if (dto.getEtat() == null || dto.getEtat().trim().isEmpty()) {
            updatedOffer.setEtat(existingOffer.getEtat());
        }
        
        Offer savedOffer = offerRepository.save(updatedOffer);
        return toDto(savedOffer);
    }

    @Override
    @Transactional
    public void deleteOffer(Long id) {
        if (id == null) {
            throw new IllegalArgumentException("L'ID de l'offre ne peut pas être nul");
        }
        
        if (!offerRepository.existsById(id)) {
            throw new IllegalArgumentException("Offre non trouvée avec l'ID: " + id);
        }
        
        offerRepository.deleteById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<OfferDTO> getNonAppliedOffersByStudentId(Long studentId) {
        if (studentId == null) {
            throw new IllegalArgumentException("L'ID de l'étudiant ne peut pas être nul");
        }
        
        accountRepository.findById(studentId)
            .orElseThrow(() -> new IllegalArgumentException("Étudiant non trouvé avec l'ID: " + studentId));
        
        List<Offer> allOffers = offerRepository.findAll();
        
        List<Long> appliedOfferIds = applicationRepository.findByAccountId(studentId).stream()
            .map(application -> application.getOffer().getId_off())
            .toList();
        
        return allOffers.stream()
            .filter(offer -> !appliedOfferIds.contains(offer.getId_off()))
            .map(this::toDto)
            .toList();
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getInternshipsByCreatorId(Long accountId) {
        accountRepository.findById(accountId)
            .orElseThrow(() -> new IllegalArgumentException("Compte non trouvé avec l'ID: " + accountId));
        
        List<Offer> creatorOffers = offerRepository.findByCreatorId(accountId);
        List<Map<String, Object>> result = new ArrayList<>();
        
        for (Offer offer : creatorOffers) {
            List<Application> acceptedApplications = applicationRepository.findByOfferIdAndValidate(offer.getId_off(), true);
            
            for (Application app : acceptedApplications) {
                Map<String, Object> internshipMap = new HashMap<>();
                Map<String, Object> offreMap = new HashMap<>();
                
                if (app.getAccount() != null) {
                    Map<String, Object> etudiantMap = new HashMap<>();
                    Account studentAccount = app.getAccount();
                    
                    try {
                        User etudiant = studentAccount.getUser();
                        
                        if (etudiant != null) {
                            String fullName = etudiant.getName() != null ? etudiant.getName() : "";
                            
                            if (fullName.isEmpty()) {
                                fullName = studentAccount.getLogin() != null ? studentAccount.getLogin() : "Étudiant";
                            }
                            
                            String[] nameParts = fullName.split(" ", 2);
                            String nom = nameParts.length > 0 ? nameParts[0] : "Étudiant";
                            String prenom = nameParts.length > 1 ? nameParts[1] : "";
                            
                            etudiantMap.put("id", etudiant.getId());
                            etudiantMap.put("prenom", prenom);
                            etudiantMap.put("nom", nom);
                            etudiantMap.put("email", etudiant.getEmailAddress() != null ? 
                                etudiant.getEmailAddress() : getEmailFromAccount(studentAccount));
                        } else {
                            etudiantMap.put("id", studentAccount.getId_acc());
                            etudiantMap.put("prenom", studentAccount.getLogin());
                            etudiantMap.put("nom", "");
                            etudiantMap.put("email", getEmailFromAccount(studentAccount));
                        }
                    } catch (jakarta.persistence.EntityNotFoundException ex) {
                        etudiantMap.put("id", studentAccount.getId_acc());
                        etudiantMap.put("prenom", studentAccount.getLogin());
                        etudiantMap.put("nom", "");
                        etudiantMap.put("email", getEmailFromAccount(studentAccount));
                    }
                    
                    internshipMap.put("etudiant", etudiantMap);
                }
                
                offreMap.put("id", offer.getId_off());
                offreMap.put("titre", offer.getTitre() != null ? offer.getTitre() : "");
                offreMap.put("description", offer.getDescription() != null ? offer.getDescription() : "");
                offreMap.put("ville", offer.getVille() != null ? offer.getVille() : "");
                offreMap.put("duree", offer.getDuree() != null ? offer.getDuree() : "");
                offreMap.put("filiere", offer.getFiliere() != null ? offer.getFiliere() : "");
                offreMap.put("etat", offer.getEtat() != null ? offer.getEtat() : "en_attente");
                
                if (offer.getDomain() != null) {
                    offreMap.put("domaine", offer.getDomain().getName() != null ? 
                        offer.getDomain().getName() : "");
                }
                
                internshipMap.put("offre", offreMap);
                internshipMap.put("progression", 0);
                
                result.add(internshipMap);
            }
        }
        
        return result;
    }

    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getApplicationsByCreatorId(Long accountId) {
        accountRepository.findById(accountId)
            .orElseThrow(() -> new IllegalArgumentException("Compte non trouvé avec l'ID: " + accountId));
        
        List<Offer> creatorOffers = offerRepository.findByCreatorId(accountId);
        List<Map<String, Object>> result = new ArrayList<>();
        
        for (Offer offer : creatorOffers) {
            List<Application> applications = applicationRepository.findByOfferId(offer.getId_off());
            
            for (Application app : applications) {
                Map<String, Object> appMap = new HashMap<>();
                
                appMap.put("id", app.getId());
                appMap.put("message", app.getMessage());
                appMap.put("validate", app.getValidate()); // ✅ getValidate() au lieu de isValidate()
                appMap.put("datePostulation", new java.util.Date().toString());
                
                Map<String, Object> offreMap = new HashMap<>();
                offreMap.put("id", offer.getId_off());
                offreMap.put("titre", offer.getTitre());
                offreMap.put("description", offer.getDescription());
                offreMap.put("ville", offer.getVille());
                offreMap.put("duree", offer.getDuree());
                offreMap.put("filiere", offer.getFiliere());
                offreMap.put("typeStage", offer.getTypeStage());
                offreMap.put("remuneration", offer.getRemuneration());
                appMap.put("offre", offreMap);
                
                if (app.getAccount() != null) {
                    Map<String, Object> etudiantMap = new HashMap<>();
                    Account studentAccount = app.getAccount();

                    try {
                        User etudiant = studentAccount.getUser();
                        if (etudiant != null) {
                            String fullName = etudiant.getName() != null ? etudiant.getName() : "";
                            if (fullName.isEmpty()) {
                                fullName = studentAccount.getLogin() != null ? studentAccount.getLogin() : "Étudiant";
                            }
                            String[] nameParts = fullName.split(" ", 2);
                            String prenom = nameParts.length > 0 ? nameParts[0] : "Étudiant";
                            String nom = nameParts.length > 1 ? nameParts[1] : "";

                            etudiantMap.put("id", etudiant.getId());
                            etudiantMap.put("prenom", prenom);
                            etudiantMap.put("nom", nom);
                            etudiantMap.put("email", etudiant.getEmailAddress() != null ? 
                                etudiant.getEmailAddress() : getEmailFromAccount(studentAccount));
                            etudiantMap.put("telephone", etudiant.getPhoneNumber() != null ? 
                                etudiant.getPhoneNumber() : "");
                        } else {
                            etudiantMap.put("id", studentAccount.getId_acc());
                            etudiantMap.put("prenom", studentAccount.getLogin());
                            etudiantMap.put("nom", "");
                            etudiantMap.put("email", getEmailFromAccount(studentAccount));
                            etudiantMap.put("telephone", "");
                        }
                    } catch (jakarta.persistence.EntityNotFoundException ex) {
                        etudiantMap.put("id", studentAccount.getId_acc());
                        etudiantMap.put("prenom", studentAccount.getLogin());
                        etudiantMap.put("nom", "");
                        etudiantMap.put("email", getEmailFromAccount(studentAccount));
                        etudiantMap.put("telephone", "");
                    }

                    appMap.put("etudiant", etudiantMap);

                    if (app.getCvPath() != null) {
                        appMap.put("cvPath", app.getCvPath());
                    }
                }
                
                result.add(appMap);
            }
        }
        
        return result;
    }

    // ✅ Corriger aussi updateApplicationStatus
    @Override
    @Transactional
    public boolean updateApplicationStatus(Long applicationId, boolean validate) {
        if (applicationId == null) {
            throw new IllegalArgumentException("L'ID de la candidature ne peut pas être nul");
        }
        
        Application application = applicationRepository.findById(applicationId)
            .orElseThrow(() -> new IllegalArgumentException("Candidature non trouvée avec l'ID: " + applicationId));
        
        application.setValidate(validate); // ✅ setValidate() accepte Boolean
        applicationRepository.save(application);
        
        return true;
    }

    @Override
    @Transactional
    public boolean updateApplicationStatusByOwner(Long applicationId, boolean validate, Long ownerAccountId) {
        if (applicationId == null) {
            throw new IllegalArgumentException("L'ID de la candidature ne peut pas être nul");
        }

        Application application = applicationRepository.findById(applicationId)
            .orElseThrow(() -> new IllegalArgumentException("Candidature non trouvée avec l'ID: " + applicationId));

        if (application.getOffer() == null || application.getOffer().getCreator() == null) {
            throw new IllegalArgumentException("Offre ou créateur introuvable pour la candidature");
        }

        Long creatorId = application.getOffer().getCreator().getId_acc();
        if (!creatorId.equals(ownerAccountId)) {
            throw new IllegalArgumentException("Non autorisé à modifier cette candidature");
        }

        application.setValidate(validate); // ✅ setValidate() accepte Boolean
        applicationRepository.save(application);
        return true;
    }
}