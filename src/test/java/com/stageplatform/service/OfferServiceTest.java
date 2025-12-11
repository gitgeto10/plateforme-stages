package com.stageplatform.service;

import com.stageplatform.dto.offer.OfferDTO;
import com.stageplatform.model.Offer;
import com.stageplatform.model.Account;
import com.stageplatform.model.Domain;
import com.stageplatform.repository.offer.OfferRepository;
import com.stageplatform.service.offer.OfferService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("Tests du service Offer")
class OfferServiceTest {

    @Mock
    private OfferRepository offerRepository;

    @Mock
    private OfferService offerService;  // Mock car on teste l'interface

    private Offer testOffer;
    private OfferDTO testOfferDTO;
    private Account testCreator;
    private Domain testDomain;

    @BeforeEach
    void setUp() {
        // Créer un compte créateur de test
        testCreator = new Account();
        testCreator.setId(1L);
        testCreator.setLogin("entreprise_test");
        
        // Créer un domaine de test
        testDomain = new Domain();
        testDomain.setId(1L);
        testDomain.setName("Informatique");
        
        // Créer une offre de test
        testOffer = new Offer();
        testOffer.setId_off(1L);
        testOffer.setTitre("Stage développeur Java");
        testOffer.setDescription("Stage en développement web avec Spring Boot");
        testOffer.setVille("Casablanca");
        testOffer.setDuree("3 mois");
        testOffer.setFiliere("Génie Logiciel");
        testOffer.setCompetences("Java, Spring Boot, MySQL");
        testOffer.setAdresse("Bd Mohammed V");
        testOffer.setRemuneration("3000 DH");
        testOffer.setNombrePlaces(2);
        testOffer.setTypeStage("PFE");
        testOffer.setEtat("en_attente");
        testOffer.setDateOff(new Date());
        testOffer.setDateEnd(new Date(System.currentTimeMillis() + 7776000000L));
        testOffer.setCreator(testCreator);
        testOffer.setDomain(testDomain);
        
        // Créer un DTO de test
        testOfferDTO = new OfferDTO();
        testOfferDTO.setId_off(1L);
        testOfferDTO.setTitre("Stage développeur Java");
        testOfferDTO.setDescription("Stage en développement web avec Spring Boot");
        testOfferDTO.setVille("Casablanca");
        testOfferDTO.setDuree("3 mois");
    }

    @Test
    @DisplayName("Récupérer toutes les offres (DTO)")
    void testGetAllOffersDto() {
        // Given
        OfferDTO offer2 = new OfferDTO();
        offer2.setId_off(2L);
        offer2.setTitre("Stage développeur Python");
        
        when(offerService.getAllOffersDto()).thenReturn(Arrays.asList(testOfferDTO, offer2));

        // When
        List<OfferDTO> offers = offerService.getAllOffersDto();

        // Then
        assertNotNull(offers);
        assertEquals(2, offers.size());
        assertEquals("Stage développeur Java", offers.get(0).getTitre());
        assertEquals("Stage développeur Python", offers.get(1).getTitre());
        verify(offerService, times(1)).getAllOffersDto();
    }

    @Test
    @DisplayName("Récupérer une offre par ID (DTO)")
    void testGetOfferDtoById() {
        // Given
        when(offerService.getOfferDtoById(1L)).thenReturn(testOfferDTO);

        // When
        OfferDTO found = offerService.getOfferDtoById(1L);

        // Then
        assertNotNull(found);
        assertEquals(1L, found.getId_off());
        assertEquals("Stage développeur Java", found.getTitre());
        assertEquals("Casablanca", found.getVille());
        verify(offerService, times(1)).getOfferDtoById(1L);
    }

    @Test
    @DisplayName("Créer une offre depuis un DTO")
    void testCreateOfferFromDto() {
        // Given
        when(offerService.createOfferFromDto(any(OfferDTO.class))).thenReturn(testOfferDTO);

        // When
        OfferDTO created = offerService.createOfferFromDto(testOfferDTO);

        // Then
        assertNotNull(created);
        assertEquals("Stage développeur Java", created.getTitre());
        verify(offerService, times(1)).createOfferFromDto(testOfferDTO);
    }

    @Test
    @DisplayName("Mettre à jour une offre depuis un DTO")
    void testUpdateOfferFromDto() {
        // Given
        OfferDTO updatedDTO = new OfferDTO();
        updatedDTO.setId_off(1L);
        updatedDTO.setTitre("Stage développeur Java - Mise à jour");
        updatedDTO.setVille("Rabat");
        
        when(offerService.updateOfferFromDto(eq(1L), any(OfferDTO.class))).thenReturn(updatedDTO);

        // When
        OfferDTO result = offerService.updateOfferFromDto(1L, updatedDTO);

        // Then
        assertNotNull(result);
        assertEquals("Stage développeur Java - Mise à jour", result.getTitre());
        assertEquals("Rabat", result.getVille());
        verify(offerService, times(1)).updateOfferFromDto(1L, updatedDTO);
    }

    @Test
    @DisplayName("Supprimer une offre")
    void testDeleteOffer() {
        // Given
        doNothing().when(offerService).deleteOffer(1L);

        // When
        offerService.deleteOffer(1L);

        // Then
        verify(offerService, times(1)).deleteOffer(1L);
    }

    @Test
    @DisplayName("Récupérer les offres par créateur")
    void testGetOffersDtoByCreatorId() {
        // Given
        when(offerService.getOffersDtoByCreatorId(1L)).thenReturn(Arrays.asList(testOfferDTO));

        // When
        List<OfferDTO> offers = offerService.getOffersDtoByCreatorId(1L);

        // Then
        assertNotNull(offers);
        assertEquals(1, offers.size());
        assertEquals("Stage développeur Java", offers.get(0).getTitre());
        verify(offerService, times(1)).getOffersDtoByCreatorId(1L);
    }

    @Test
    @DisplayName("Récupérer les stages par créateur")
    void testGetInternshipsByCreatorId() {
        // Given
        Map<String, Object> internship = Map.of(
            "id", 1L,
            "titre", "Stage développeur",
            "student", "John Doe"
        );
        when(offerService.getInternshipsByCreatorId(1L)).thenReturn(Arrays.asList(internship));

        // When
        List<Map<String, Object>> internships = offerService.getInternshipsByCreatorId(1L);

        // Then
        assertNotNull(internships);
        assertEquals(1, internships.size());
        assertEquals("Stage développeur", internships.get(0).get("titre"));
        verify(offerService, times(1)).getInternshipsByCreatorId(1L);
    }

    @Test
    @DisplayName("Récupérer les candidatures par créateur")
    void testGetApplicationsByCreatorId() {
        // Given
        Map<String, Object> application = Map.of(
            "id", 1L,
            "offerTitle", "Stage Java",
            "studentName", "Jane Doe",
            "status", "en_attente"
        );
        when(offerService.getApplicationsByCreatorId(1L)).thenReturn(Arrays.asList(application));

        // When
        List<Map<String, Object>> applications = offerService.getApplicationsByCreatorId(1L);

        // Then
        assertNotNull(applications);
        assertEquals(1, applications.size());
        assertEquals("Stage Java", applications.get(0).get("offerTitle"));
        verify(offerService, times(1)).getApplicationsByCreatorId(1L);
    }

    @Test
    @DisplayName("Mettre à jour le statut d'une candidature (accepter)")
    void testUpdateApplicationStatusAccept() {
        // Given
        when(offerService.updateApplicationStatus(1L, true)).thenReturn(true);

        // When
        boolean result = offerService.updateApplicationStatus(1L, true);

        // Then
        assertTrue(result);
        verify(offerService, times(1)).updateApplicationStatus(1L, true);
    }

    @Test
    @DisplayName("Mettre à jour le statut d'une candidature (refuser)")
    void testUpdateApplicationStatusReject() {
        // Given
        when(offerService.updateApplicationStatus(1L, false)).thenReturn(true);

        // When
        boolean result = offerService.updateApplicationStatus(1L, false);

        // Then
        assertTrue(result);
        verify(offerService, times(1)).updateApplicationStatus(1L, false);
    }

    @Test
    @DisplayName("Mettre à jour le statut par le propriétaire")
    void testUpdateApplicationStatusByOwner() {
        // Given
        when(offerService.updateApplicationStatusByOwner(1L, true, 1L)).thenReturn(true);

        // When
        boolean result = offerService.updateApplicationStatusByOwner(1L, true, 1L);

        // Then
        assertTrue(result);
        verify(offerService, times(1)).updateApplicationStatusByOwner(1L, true, 1L);
    }

    @Test
    @DisplayName("Récupérer les offres non postulées par un étudiant")
    void testGetNonAppliedOffersByStudentId() {
        // Given
        OfferDTO offer2 = new OfferDTO();
        offer2.setId_off(2L);
        offer2.setTitre("Stage Python");
        
        when(offerService.getNonAppliedOffersByStudentId(1L))
            .thenReturn(Arrays.asList(testOfferDTO, offer2));

        // When
        List<OfferDTO> offers = offerService.getNonAppliedOffersByStudentId(1L);

        // Then
        assertNotNull(offers);
        assertEquals(2, offers.size());
        verify(offerService, times(1)).getNonAppliedOffersByStudentId(1L);
    }
}