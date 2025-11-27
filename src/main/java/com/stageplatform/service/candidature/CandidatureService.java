
package com.stageplatform.service.candidature;

import com.stageplatform.model.Application;
import com.stageplatform.model.Account;
import com.stageplatform.model.Offer;
import com.stageplatform.repository.candidature.ApplicationRepository;
import com.stageplatform.repository.account.AccountRepository;
import com.stageplatform.repository.offer.OfferRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.util.List;

@Service
public class CandidatureService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private OfferRepository offerRepository;

    private static final String UPLOAD_DIR = System.getProperty("user.dir") + "/uploads/";

    public Application postuler(String message, Long accountId, Long offerId, MultipartFile cvFile) throws IOException {
        if (cvFile == null || cvFile.isEmpty()) {
            throw new IllegalArgumentException("Le fichier CV est manquant !");
        }

        Account acc = accountRepository.findById(accountId)
                .orElseThrow(() -> new RuntimeException("Compte introuvable !"));

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Offre introuvable !"));

        File uploadDir = new File(UPLOAD_DIR);
        if (!uploadDir.exists()) uploadDir.mkdirs();

        String fileName = System.currentTimeMillis() + "_" + cvFile.getOriginalFilename();
        File destinationFile = new File(uploadDir, fileName);
        cvFile.transferTo(destinationFile);

        Application app = new Application();
        app.setMessage(message);
        app.setAccount(acc);
        app.setOffer(offer);
        app.setValidate(false);
        app.setCvPath(destinationFile.getAbsolutePath());

        return applicationRepository.save(app);
    }
    
    public List<Application> getCandidaturesByAccountId(Long accountId) {
        return applicationRepository.findByAccountId(accountId);
    }
    
    public Application getCandidatureById(Long id) {
        return applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Candidature non trouvée avec l'ID : " + id));
    }
}
