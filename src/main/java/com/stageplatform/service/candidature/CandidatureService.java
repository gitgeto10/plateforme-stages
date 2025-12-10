package com.stageplatform.service.candidature;

import com.stageplatform.model.Application;
import com.stageplatform.model.Account;
import com.stageplatform.model.Offer;
import com.stageplatform.repository.candidature.ApplicationRepository;
import com.stageplatform.repository.account.AccountRepository;
import com.stageplatform.repository.offer.OfferRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
@Transactional
public class CandidatureService {

    private final ApplicationRepository applicationRepository;
    private final AccountRepository accountRepository;
    private final OfferRepository offerRepository;
    private final String uploadDir;

    @Autowired
    public CandidatureService(
            ApplicationRepository applicationRepository,
            AccountRepository accountRepository,
            OfferRepository offerRepository,
            @Value("${app.upload.dir:${user.dir}/uploads}") String uploadDir) {
        
        this.applicationRepository = applicationRepository;
        this.accountRepository = accountRepository;
        this.offerRepository = offerRepository;
        this.uploadDir = uploadDir;
        
        // Créer le répertoire de téléchargement s'il n'existe pas
        try {
            Files.createDirectories(Paths.get(uploadDir));
        } catch (IOException e) {
            throw new RuntimeException("Impossible de créer le répertoire de stockage", e);
        }
    }

    public Application postuler(String message, Long accountId, Long offerId, MultipartFile cvFile) throws IOException {
        // Validation des entrées
        if (cvFile == null || cvFile.isEmpty()) {
            throw new IllegalArgumentException("Le fichier CV est requis");
        }
        
        if (message == null || message.trim().isEmpty()) {
            throw new IllegalArgumentException("Le message de motivation est requis");
        }
        
        // Vérification de l'existence du compte et de l'offre
        Account account = accountRepository.findById(accountId)
                .orElseThrow(() -> new IllegalArgumentException("Compte introuvable"));

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new IllegalArgumentException("Offre introuvable"));
                
        // Vérifier si une candidature existe déjà pour ce compte et cette offre
        if (applicationRepository.existsByAccountIdAndOfferId(accountId, offerId)) {
            throw new IllegalStateException("Une candidature existe déjà pour cette offre");
        }

        // Créer un nom de fichier unique
        String originalFilename = Objects.requireNonNull(cvFile.getOriginalFilename());
        String fileExtension = "";
        int lastDotIndex = originalFilename.lastIndexOf('.');
        if (lastDotIndex > 0) {
            fileExtension = originalFilename.substring(lastDotIndex);
        }
        String uniqueFilename = UUID.randomUUID().toString() + fileExtension;
        
        // Enregistrer le fichier
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }
        
        Path filePath = uploadPath.resolve(uniqueFilename);
        cvFile.transferTo(filePath.toFile());

        // Créer et sauvegarder la candidature
        Application application = new Application();
        application.setMessage(message.trim());
        application.setAccount(account);
        application.setOffer(offer);
        application.setValidate(null); // NULL = EN ATTENTE par défaut
        application.setCvPath(filePath.toString());

        return applicationRepository.save(application);
    }
    
    public List<Application> getCandidaturesByAccountId(Long accountId) {
        if (accountId == null) {
            throw new IllegalArgumentException("L'ID du compte ne peut pas être nul");
        }
        return applicationRepository.findByAccountId(accountId);
    }
    
    public List<Application> getCandidaturesByOfferId(Long offerId) {
        if (offerId == null) {
            throw new IllegalArgumentException("L'ID de l'offre ne peut pas être nul");
        }
        return applicationRepository.findByOfferId(offerId);
    }
    
    public Application getCandidatureById(Long id) {
        if (id == null) {
            throw new IllegalArgumentException("L'ID de la candidature ne peut pas être nul");
        }
        return applicationRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Candidature non trouvée avec l'ID : " + id));
    }
    
    public List<Application> getCandidaturesValideesParEtudiant(Long etudiantId) {
        // Récupère uniquement les candidatures ACCEPTÉES (validate = true)
        return applicationRepository.findByAccountIdAndValidate(etudiantId, true);
    }
    
    // MÉTHODES pour l'entreprise
    public List<Application> getCandidaturesByEntrepriseId(Long entrepriseId) {
        if (entrepriseId == null) {
            throw new IllegalArgumentException("L'ID de l'entreprise ne peut pas être nul");
        }
        return applicationRepository.findByOffer_Creator_IdAcc(entrepriseId);
    }
    
    /**
     * Accepter une candidature (validate = true)
     */
    public Application accepterCandidature(Long candidatureId) {
        if (candidatureId == null) {
            throw new IllegalArgumentException("L'ID de la candidature ne peut pas être nul");
        }
        
        Application application = applicationRepository.findById(candidatureId)
                .orElseThrow(() -> new IllegalArgumentException("Candidature non trouvée avec l'ID : " + candidatureId));
        
        application.setValidate(true);
        Application saved = applicationRepository.save(application);
        
        System.out.println("✅ Candidature acceptée - ID: " + candidatureId + ", validate: " + saved.getValidate());
        
        return saved;
    }
    
    /**
     * Refuser une candidature (validate = false)
     */
    public Application refuserCandidature(Long candidatureId) {
        if (candidatureId == null) {
            throw new IllegalArgumentException("L'ID de la candidature ne peut pas être nul");
        }
        
        Application application = applicationRepository.findById(candidatureId)
                .orElseThrow(() -> new IllegalArgumentException("Candidature non trouvée avec l'ID : " + candidatureId));
        
        application.setValidate(false);
        Application saved = applicationRepository.save(application);
        
        System.out.println("❌ Candidature refusée - ID: " + candidatureId + ", validate: " + saved.getValidate());
        
        return saved;
    }
    
    /**
     * Mettre à jour le statut d'une candidature (générique)
     */
    public Application updateCandidatureStatus(Long candidatureId, Boolean validate) {
        if (candidatureId == null) {
            throw new IllegalArgumentException("L'ID de la candidature ne peut pas être nul");
        }
        
        Application application = applicationRepository.findById(candidatureId)
                .orElseThrow(() -> new IllegalArgumentException("Candidature non trouvée avec l'ID : " + candidatureId));
        
        application.setValidate(validate);
        Application saved = applicationRepository.save(application);
        
        String statut = validate == null ? "EN ATTENTE" : (validate ? "ACCEPTÉE" : "REFUSÉE");
        System.out.println("🔄 Statut mis à jour - ID: " + candidatureId + ", validate: " + validate + " (" + statut + ")");
        
        return saved;
    }
}