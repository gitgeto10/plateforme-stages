package com.stageplatform.dto;

import com.stageplatform.dto.candidature.CandidatureRequest;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import static org.junit.jupiter.api.Assertions.*;

@DisplayName("Tests du DTO CandidatureRequest")
class CandidatureRequestTest {

    @Test
    @DisplayName("Créer une candidature request complète")
    void testCandidatureRequestCreation() {
        CandidatureRequest request = new CandidatureRequest();
        request.setId(1L);
        request.setOfferId(1L);
        request.setAccountId(2L);
        request.setMessage("Lettre de motivation");
        request.setCvPath("/path/to/cv.pdf");
        request.setValidate(null); // En attente

        assertEquals(1L, request.getId());
        assertEquals(1L, request.getOfferId());
        assertEquals(2L, request.getAccountId());
        assertEquals("Lettre de motivation", request.getMessage());
        assertEquals("/path/to/cv.pdf", request.getCvPath());
        assertNull(request.getValidate());
        assertFalse(request.isValidate());
    }

    @Test
    @DisplayName("Valeurs par défaut")
    void testCandidatureRequestDefaults() {
        CandidatureRequest request = new CandidatureRequest();

        assertNull(request.getId());
        assertNull(request.getOfferId());
        assertNull(request.getAccountId());
        assertNull(request.getMessage());
        assertNull(request.getCvPath());
        assertNull(request.getValidate());
    }

    @Test
    @DisplayName("Tester la validation")
    void testCandidatureValidation() {
        CandidatureRequest request = new CandidatureRequest();
        
        // Test avec null
        request.setValidate(null);
        assertFalse(request.isValidate());
        
        // Test avec false
        request.setValidate(false);
        assertFalse(request.isValidate());
        
        // Test avec true
        request.setValidate(true);
        assertTrue(request.isValidate());
    }

    @Test
    @DisplayName("Modifier les propriétés")
    void testModifyProperties() {
        CandidatureRequest request = new CandidatureRequest();
        
        request.setMessage("Message initial");
        assertEquals("Message initial", request.getMessage());
        
        request.setMessage("Message modifié");
        assertEquals("Message modifié", request.getMessage());
    }
}