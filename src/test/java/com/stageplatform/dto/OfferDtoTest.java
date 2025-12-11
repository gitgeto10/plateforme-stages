package com.stageplatform.dto;

import com.stageplatform.dto.offer.OfferDTO;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;

import java.util.Date;

import static org.junit.jupiter.api.Assertions.*;

@DisplayName("Tests du DTO OfferDTO")
class OfferDTOTest {
    
    @Test
    @DisplayName("Créer et valider un OfferDTO complet")
    void testOfferDTOCreation() {
        // Given & When
        OfferDTO dto = new OfferDTO();
        dto.setId_off(1L);
        dto.setTitre("Stage Java");
        dto.setDescription("Développement backend");
        dto.setVille("Casablanca");
        dto.setDuree("3 mois");
        dto.setFiliere("Informatique");
        dto.setCompetences("Java, Spring Boot");
        dto.setAdresse("123 Rue Test");
        dto.setRemuneration("3000 DH");
        dto.setNombrePlaces(2);
        dto.setTypeStage("PFE");
        dto.setEtat("en_attente");
        dto.setCreatorId(1L);
        dto.setDomainId(1L);
        dto.setDateOff(new Date());
        dto.setDateEnd(new Date());

        // Then
        assertEquals(1L, dto.getId_off());
        assertEquals("Stage Java", dto.getTitre());
        assertEquals("Développement backend", dto.getDescription());
        assertEquals("Casablanca", dto.getVille());
        assertEquals("3 mois", dto.getDuree());
        assertEquals("Informatique", dto.getFiliere());
        assertEquals("Java, Spring Boot", dto.getCompetences());
        assertEquals("123 Rue Test", dto.getAdresse());
        assertEquals("3000 DH", dto.getRemuneration());
        assertEquals(2, dto.getNombrePlaces());
        assertEquals("PFE", dto.getTypeStage());
        assertEquals("en_attente", dto.getEtat());
        assertEquals(1L, dto.getCreatorId());
        assertEquals(1L, dto.getDomainId());
        assertNotNull(dto.getDateOff());
        assertNotNull(dto.getDateEnd());
    }

    @Test
    @DisplayName("Valeurs par défaut du DTO")
    void testOfferDTODefaults() {
        // Given & When
        OfferDTO dto = new OfferDTO();

        // Then
        assertNull(dto.getId_off());
        assertNull(dto.getTitre());
        assertNull(dto.getDescription());
        assertNull(dto.getVille());
        assertNull(dto.getDuree());
    }
}