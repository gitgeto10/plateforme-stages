package com.stageplatform.controller.candidature;

import com.stageplatform.dto.candidature.CandidatureRequest;
import com.stageplatform.model.Application;
import com.stageplatform.service.candidature.CandidatureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/candidature")
@CrossOrigin(origins = "*")
public class CandidatureController {

    @Autowired
    private CandidatureService candidatureService;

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
}
