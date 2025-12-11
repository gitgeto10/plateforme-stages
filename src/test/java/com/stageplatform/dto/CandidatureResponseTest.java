package com.stageplatform.dto;

import com.stageplatform.dto.candidature.CandidatureResponse;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import java.time.LocalDateTime;
import static org.junit.jupiter.api.Assertions.*;

@DisplayName("Tests du DTO CandidatureResponse")
class CandidatureResponseTest {

    @Test
    @DisplayName("Créer une candidature response complète")
    void testCandidatureResponseCreation() {
        CandidatureResponse response = new CandidatureResponse();
        response.setId(1L);
        response.setOfferId(2L);
        response.setOfferTitle("Stage Java");
        response.setAccountId(3L);
        response.setEtudiantNom("Doe");
        response.setEtudiantPrenom("John");
        response.setEtudiantEmail("john.doe@email.com");
        response.setValidate(null); // EN_ATTENTE
        response.setMessage("Lettre de motivation");
        response.setCvPath("/path/to/cv.pdf");
        response.setCreatedAt(LocalDateTime.now());

        assertEquals(1L, response.getId());
        assertEquals(2L, response.getOfferId());
        assertEquals("Stage Java", response.getOfferTitle());
        assertEquals(3L, response.getAccountId());
        assertEquals("Doe", response.getEtudiantNom());
        assertEquals("John", response.getEtudiantPrenom());
        assertEquals("john.doe@email.com", response.getEtudiantEmail());
        assertNull(response.getValidate());
        assertEquals("Lettre de motivation", response.getMessage());
        assertNotNull(response.getCreatedAt());
    }

    @Test
    @DisplayName("Tester les détails de l'offre")
    void testOfferDetails() {
        CandidatureResponse response = new CandidatureResponse();
        response.setOfferTitle("Stage Développeur");
        response.setOfferDescription("Développement backend");
        response.setVille("Casablanca");
        response.setDuree("3 mois");
        response.setTypeStage("PFE");
        response.setRemuneration("3000 DH");
        response.setEntreprise("Tech Corp");
        response.setEmailContact("contact@techcorp.ma");
        response.setTelephone("0612345678");

        assertEquals("Stage Développeur", response.getOfferTitle());
        assertEquals("Développement backend", response.getOfferDescription());
        assertEquals("Casablanca", response.getVille());
        assertEquals("3 mois", response.getDuree());
        assertEquals("PFE", response.getTypeStage());
        assertEquals("3000 DH", response.getRemuneration());
        assertEquals("Tech Corp", response.getEntreprise());
        assertEquals("contact@techcorp.ma", response.getEmailContact());
        assertEquals("0612345678", response.getTelephone());
    }

    @Test
    @DisplayName("Tester les statuts de validation")
    void testValidationStatus() {
        CandidatureResponse response = new CandidatureResponse();
        
        // En attente
        response.setValidate(null);
        assertNull(response.getValidate());
        assertFalse(response.isValidate());
        
        // Rejetée
        response.setValidate(false);
        assertFalse(response.getValidate());
        assertFalse(response.isValidate());
        
        // Acceptée
        response.setValidate(true);
        assertTrue(response.getValidate());
        assertTrue(response.isValidate());
    }

    @Test
    @DisplayName("Tester les informations de l'étudiant")
    void testStudentInfo() {
        CandidatureResponse response = new CandidatureResponse();
        response.setEtudiantNom("Martin");
        response.setEtudiantPrenom("Sophie");
        response.setEtudiantEmail("sophie.martin@email.com");

        assertEquals("Martin", response.getEtudiantNom());
        assertEquals("Sophie", response.getEtudiantPrenom());
        assertEquals("sophie.martin@email.com", response.getEtudiantEmail());
    }

    @Test
    @DisplayName("Valeurs par défaut")
    void testDefaultValues() {
        CandidatureResponse response = new CandidatureResponse();

        assertNull(response.getId());
        assertNull(response.getOfferId());
        assertNull(response.getOfferTitle());
        assertNull(response.getAccountId());
        assertNull(response.getValidate());
        assertNull(response.getMessage());
        assertNull(response.getCvPath());
        assertNull(response.getCreatedAt());
    }

    @Test
    @DisplayName("Tester l'entreprise")
    void testEntrepriseInfo() {
        CandidatureResponse response = new CandidatureResponse();
        response.setEntrepriseId(10L);
        response.setEntreprise("Innovation Tech");
        response.setEmailContact("rh@innovation.ma");
        response.setTelephone("0522334455");

        assertEquals(10L, response.getEntrepriseId());
        assertEquals("Innovation Tech", response.getEntreprise());
        assertEquals("rh@innovation.ma", response.getEmailContact());
        assertEquals("0522334455", response.getTelephone());
    }
}