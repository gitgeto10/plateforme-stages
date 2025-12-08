package com.stageplatform.service.offer;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Collections;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;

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

        // Log des dates avant traitement
        System.out.println("fromDto - Date de début reçue: " + dto.getDateOff());
        System.out.println("fromDto - Date de fin reçue: " + dto.getDateEnd());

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
        
        // Gestion du créateur (Account)
        if (dto.getCreatorId() != null) {
            Account creator = accountRepository.findById(dto.getCreatorId())
                .orElseThrow(() -> new IllegalArgumentException("Créateur non trouvé avec l'ID: " + dto.getCreatorId()));
            target.setCreator(creator);
        }
        
        // Gestion du domaine (Domain)
        if (dto.getDomainId() != null) {
            Domain domain = domainRepository.findById(dto.getDomainId())
                .orElseThrow(() -> new IllegalArgumentException("Domaine non trouvé avec l'ID: " + dto.getDomainId()));
            target.setDomain(domain);
        }
        
        // Si l'état n'est pas fourni, on met une valeur par défaut
        if (dto.getEtat() == null || dto.getEtat().isEmpty()) {
            target.setEtat("en_attente");
        } else {
            target.setEtat(dto.getEtat());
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
    @Transactional
    public OfferDTO createOfferFromDto(OfferDTO dto) {
        // Validation des champs obligatoires
        if (dto.getTitre() == null || dto.getTitre().trim().isEmpty()) {
            throw new IllegalArgumentException("Le titre est obligatoire");
        }
        
        if (dto.getCreatorId() == null) {
            throw new IllegalArgumentException("L'ID du créateur est requis");
        }
        
        // Vérification de l'existence du créateur
        Account creator = accountRepository.findById(dto.getCreatorId())
            .orElseThrow(() -> new IllegalArgumentException("Créateur non trouvé avec l'ID: " + dto.getCreatorId()));
        
        // Vérification de l'existence du domaine si spécifié
        if (dto.getDomainId() != null) {
            domainRepository.findById(dto.getDomainId())
                .orElseThrow(() -> new IllegalArgumentException("Domaine non trouvé avec l'ID: " + dto.getDomainId()));
        }
        
        // Création de l'entité
        Offer offer = fromDto(dto, null);
        
        // Si l'état n'est pas défini, on met une valeur par défaut
        if (offer.getEtat() == null || offer.getEtat().trim().isEmpty()) {
            offer.setEtat("en_attente");
        }
        
        // Sauvegarde de l'offre
        Offer savedOffer = offerRepository.save(offer);
        return toDto(savedOffer);
    }
    
    @Override
    @Transactional
    public OfferDTO updateOfferFromDto(Long id, OfferDTO dto) {
        if (id == null) {
            throw new IllegalArgumentException("L'ID de l'offre ne peut pas être nul");
        }
        
        // Vérifier que l'offre existe
        Offer existingOffer = offerRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Offre non trouvée avec l'ID: " + id));
        
        // Vérification de l'existence du domaine si spécifié
        if (dto.getDomainId() != null) {
            domainRepository.findById(dto.getDomainId())
                .orElseThrow(() -> new IllegalArgumentException("Domaine non trouvé avec l'ID: " + dto.getDomainId()));
        }
        
        // Mise à jour de l'entité existante avec les nouvelles valeurs
        Offer updatedOffer = fromDto(dto, existingOffer);
        
        // Si l'état n'est pas fourni, on garde l'état existant
        if (dto.getEtat() == null || dto.getEtat().trim().isEmpty()) {
            updatedOffer.setEtat(existingOffer.getEtat());
        }
        
        // Sauvegarde de l'offre mise à jour
        Offer savedOffer = offerRepository.save(updatedOffer);
        return toDto(savedOffer);
    }

    @Override
    @Transactional
    public void deleteOffer(Long id) {
        if (id == null) {
            throw new IllegalArgumentException("L'ID de l'offre ne peut pas être nul");
        }
        
        // Vérifier que l'offre existe
        if (!offerRepository.existsById(id)) {
            throw new IllegalArgumentException("Offre non trouvée avec l'ID: " + id);
        }
        
        // Supprimer l'offre
        offerRepository.deleteById(id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<OfferDTO> getNonAppliedOffersByStudentId(Long studentId) {
        if (studentId == null) {
            throw new IllegalArgumentException("L'ID de l'étudiant ne peut pas être nul");
        }
        
        // Vérifier que le compte étudiant existe
        accountRepository.findById(studentId)
            .orElseThrow(() -> new IllegalArgumentException("Étudiant non trouvé avec l'ID: " + studentId));
        
        // Récupérer toutes les offres
        List<Offer> allOffers = offerRepository.findAll();
        
        // Récupérer les IDs des offres auxquelles l'étudiant a déjà postulé
        List<Long> appliedOfferIds = applicationRepository.findByAccountId(studentId).stream()
            .map(application -> application.getOffer().getId_off())
            .toList();
        
        // Filtrer pour ne garder que les offres non postulées
        return allOffers.stream()
            .filter(offer -> !appliedOfferIds.contains(offer.getId_off()))
            .map(this::toDto)
            .toList();
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getInternshipsByCreatorId(Long accountId) {
        // Vérifier que le compte existe
        accountRepository.findById(accountId)
            .orElseThrow(() -> new IllegalArgumentException("Compte non trouvé avec l'ID: " + accountId));
        
        // Récupérer les offres créées par ce compte
        List<Offer> creatorOffers = offerRepository.findByCreatorId(accountId);
        List<Map<String, Object>> result = new ArrayList<>();
        
        for (Offer offer : creatorOffers) {
            // Récupérer les candidatures acceptées pour cette offre
            List<Application> acceptedApplications = applicationRepository.findByOfferIdAndValidate(offer.getId_off(), true);
            
            for (Application app : acceptedApplications) {
                Map<String, Object> internshipMap = new HashMap<>();
                Map<String, Object> offreMap = new HashMap<>();
                
                // Informations de l'étudiant
                if (app.getAccount() != null) {
                    Map<String, Object> etudiantMap = new HashMap<>();
                    Account studentAccount = app.getAccount();
                    
                    try {
                        // Essayer de charger l'utilisateur
                        User etudiant = studentAccount.getUser();
                        
                        // Vérifier explicitement si l'utilisateur existe en accédant à ses propriétés
                        if (etudiant != null) {
                            String fullName = etudiant.getName() != null ? etudiant.getName() : "";
                            
                            // Si le nom est vide, utiliser le login du compte
                            if (fullName.isEmpty()) {
                                fullName = studentAccount.getLogin() != null ? studentAccount.getLogin() : "Étudiant";
                            }
                            
                            String[] nameParts = fullName.split(" ", 2);
                            String nom = nameParts.length > 0 ? nameParts[0] : "Étudiant";
                            String prenom = nameParts.length > 1 ? nameParts[1] : "";
                            
                            etudiantMap.put("id", etudiant.getId());
                            etudiantMap.put("prenom", prenom);
                            etudiantMap.put("nom", nom);
                            etudiantMap.put("email", etudiant.getEmailAddress() != null ? etudiant.getEmailAddress() : studentAccount.getEmail());
                        } else {
                            // Si l'utilisateur est null, utiliser les données du compte
                            etudiantMap.put("id", studentAccount.getId_acc());
                            etudiantMap.put("prenom", studentAccount.getLogin());
                            etudiantMap.put("nom", "");
                            etudiantMap.put("email", studentAccount.getEmail() != null ? studentAccount.getEmail() : "");
                        }
                    } catch (jakarta.persistence.EntityNotFoundException ex) {
                        // Si l'utilisateur n'existe pas en base de données, utiliser les données du compte
                        System.err.println("Utilisateur associé au compte ID " + 
                            studentAccount.getId_acc() + " n'existe pas en base");
                        etudiantMap.put("id", studentAccount.getId_acc());
                        etudiantMap.put("prenom", studentAccount.getLogin());
                        etudiantMap.put("nom", "");
                        etudiantMap.put("email", studentAccount.getEmail() != null ? studentAccount.getEmail() : "");
                    }
                    
                    internshipMap.put("etudiant", etudiantMap);
                }
                
                // Informations de l'offre
                offreMap.put("id", offer.getId_off());
                offreMap.put("titre", offer.getTitre() != null ? offer.getTitre() : "");
                offreMap.put("description", offer.getDescription() != null ? offer.getDescription() : "");
                offreMap.put("ville", offer.getVille() != null ? offer.getVille() : "");
                offreMap.put("duree", offer.getDuree() != null ? offer.getDuree() : "");
                offreMap.put("filiere", offer.getFiliere() != null ? offer.getFiliere() : "");
                offreMap.put("etat", offer.getEtat() != null ? offer.getEtat() : "en_attente");
                
                // Ajouter le domaine s'il existe
                if (offer.getDomain() != null) {
                    offreMap.put("domaine", offer.getDomain().getName() != null ? 
                        offer.getDomain().getName() : "");
                }
                
                internshipMap.put("offre", offreMap);
                
                // Ajouter une progression par défaut (à implémenter si nécessaire)
                internshipMap.put("progression", 0);
                
                result.add(internshipMap);
            }
        }
        
        return result;
    }
    
    @Override
    @Transactional
    public boolean updateApplicationStatus(Long applicationId, boolean validate) {
        if (applicationId == null) {
            throw new IllegalArgumentException("L'ID de la candidature ne peut pas être nul");
        }
        
        // Récupérer la candidature
        Application application = applicationRepository.findById(applicationId)
            .orElseThrow(() -> new IllegalArgumentException("Candidature non trouvée avec l'ID: " + applicationId));
        
        // Mettre à jour le statut de la candidature
        application.setValidate(validate);
        
        // Sauvegarder les modifications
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

        application.setValidate(validate);
        applicationRepository.save(application);
        return true;
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getApplicationsByCreatorId(Long accountId) {
        // Vérifier que le compte existe
        accountRepository.findById(accountId)
            .orElseThrow(() -> new IllegalArgumentException("Compte non trouvé avec l'ID: " + accountId));
        
        // Récupérer les offres créées par ce compte
        List<Offer> creatorOffers = offerRepository.findByCreatorId(accountId);
        List<Map<String, Object>> result = new ArrayList<>();
        
        for (Offer offer : creatorOffers) {
            // Récupérer toutes les candidatures pour cette offre
            List<Application> applications = applicationRepository.findByOfferId(offer.getId_off());
            
            for (Application app : applications) {
                Map<String, Object> appMap = new HashMap<>();
                
                // Informations de base de la candidature
                appMap.put("id", app.getId());
                appMap.put("message", app.getMessage());
                appMap.put("validate", app.isValidate());
                // Utiliser la date actuelle comme date de postulation par défaut
                appMap.put("datePostulation", new java.util.Date().toString());
                
                // Informations de l'offre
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
                
                // Informations du candidat
                if (app.getAccount() != null) {
                    Map<String, Object> etudiantMap = new HashMap<>();
                    Account studentAccount = app.getAccount();

                    try {
                        User etudiant = studentAccount.getUser();
                        if (etudiant != null) {
                            // Diviser le nom complet en prénom et nom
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
                            etudiantMap.put("email", etudiant.getEmailAddress() != null ? etudiant.getEmailAddress() : studentAccount.getEmail());
                            etudiantMap.put("telephone", etudiant.getPhoneNumber() != null ? etudiant.getPhoneNumber() : "");
                        } else {
                            // Si l'utilisateur est null, utiliser les données du compte
                            etudiantMap.put("id", studentAccount.getId_acc());
                            etudiantMap.put("prenom", studentAccount.getLogin());
                            etudiantMap.put("nom", "");
                            etudiantMap.put("email", studentAccount.getEmail() != null ? studentAccount.getEmail() : "");
                            etudiantMap.put("telephone", "");
                        }
                    } catch (jakarta.persistence.EntityNotFoundException ex) {
                        // Si l'utilisateur n'existe pas en base de données, utiliser les données du compte
                        System.err.println("Utilisateur associé au compte ID " + studentAccount.getId_acc() + " n'existe pas en base");
                        etudiantMap.put("id", studentAccount.getId_acc());
                        etudiantMap.put("prenom", studentAccount.getLogin());
                        etudiantMap.put("nom", "");
                        etudiantMap.put("email", studentAccount.getEmail() != null ? studentAccount.getEmail() : "");
                        etudiantMap.put("telephone", "");
                    }

                    appMap.put("etudiant", etudiantMap);

                    // Ajouter le CV si disponible
                    if (app.getCvPath() != null) {
                        appMap.put("cvPath", app.getCvPath());
                    }
                }
                
                result.add(appMap);
            }
        }
        
        return result;
    }
}