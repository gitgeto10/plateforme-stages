package com.stageplatform.controller;

import com.stageplatform.dto.offer.OfferDTO;
import com.stageplatform.model.Account;
import com.stageplatform.model.Domain;
import com.stageplatform.model.Offer;
import com.stageplatform.repository.account.AccountRepository;
import com.stageplatform.repository.domain.DomainRepository;
import com.stageplatform.repository.offer.OfferRepository;
import com.stageplatform.service.offer.OfferService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.Date;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@DisplayName("Tests du contrôleur Offer")
class OfferControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private OfferService offerService;

    @MockBean
    private OfferRepository offerRepository;

    @MockBean
    private AccountRepository accountRepository;

    @MockBean
    private DomainRepository domainRepository;

    private OfferDTO testOfferDTO;
    private Offer testOffer;
    private Account testAccount;
    private Domain testDomain;

    @BeforeEach
    void setUp() {
        // Mock Account
        testAccount = new Account();
        testAccount.setId(1L);
        testAccount.setLogin("entreprise_test");

        // Mock Domain
        testDomain = new Domain();
        testDomain.setId(1L);
        testDomain.setName("Informatique");

        // Mock Offer
        testOffer = new Offer();
        testOffer.setId_off(1L);
        testOffer.setTitre("Stage Test");
        testOffer.setDescription("Description test");
        testOffer.setVille("Casablanca");
        testOffer.setDuree("3 mois");
        testOffer.setEtat("validé");
        testOffer.setDateOff(new Date());
        testOffer.setCreator(testAccount);
        testOffer.setDomain(testDomain);
        testOffer.setFiliere("Informatique");

        // Mock OfferDTO
        testOfferDTO = new OfferDTO();
        testOfferDTO.setId_off(1L);
        testOfferDTO.setTitre("Stage Test");
        testOfferDTO.setDescription("Description test");
        testOfferDTO.setVille("Casablanca");
        testOfferDTO.setDuree("3 mois");
        testOfferDTO.setEtat("validé");
        testOfferDTO.setFiliere("Informatique");
        testOfferDTO.setCreatorId(1L);
        testOfferDTO.setDomainId(1L);
    }

    @Test
    @WithMockUser
    @DisplayName("Récupérer toutes les offres")
    void testGetAllOffers() throws Exception {
        when(offerService.getAllOffersDto()).thenReturn(Arrays.asList(testOfferDTO));

        mockMvc.perform(get("/api/offers"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$[0].titre").value("Stage Test"))
                .andExpect(jsonPath("$[0].ville").value("Casablanca"));

        verify(offerService, times(1)).getAllOffersDto();
    }

    @Test
    @WithMockUser
    @DisplayName("Récupérer une offre par ID")
    void testGetOfferById() throws Exception {
        when(offerService.getOfferDtoById(1L)).thenReturn(testOfferDTO);

        mockMvc.perform(get("/api/offers/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titre").value("Stage Test"))
                .andExpect(jsonPath("$.duree").value("3 mois"));

        verify(offerService, times(1)).getOfferDtoById(1L);
    }

    @Test
    @WithMockUser
    @DisplayName("Récupérer une offre inexistante")
    void testGetOfferById_NotFound() throws Exception {
        when(offerService.getOfferDtoById(999L)).thenReturn(null);

        mockMvc.perform(get("/api/offers/999"))
                .andExpect(status().isNotFound())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("Offre non trouvée")));

        verify(offerService, times(1)).getOfferDtoById(999L);
    }

    @Test
    @WithMockUser
    @DisplayName("Récupérer les offres par créateur")
    void testGetOffersByCreator() throws Exception {
        when(offerService.getOffersDtoByCreatorId(1L)).thenReturn(Arrays.asList(testOfferDTO));

        mockMvc.perform(get("/api/offers/creator/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$[0].creatorId").value(1));

        verify(offerService, times(1)).getOffersDtoByCreatorId(1L);
    }

    @Test
    @WithMockUser
    @DisplayName("Récupérer les offres non postulées par étudiant")
    void testGetNonAppliedOffersByStudent() throws Exception {
        when(offerService.getNonAppliedOffersByStudentId(1L)).thenReturn(Arrays.asList(testOfferDTO));

        mockMvc.perform(get("/api/offers/student/1/not-applied"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray());

        verify(offerService, times(1)).getNonAppliedOffersByStudentId(1L);
    }

    @Test
    @WithMockUser(roles = "ENTREPRISE")
    @DisplayName("Créer une nouvelle offre")
    void testCreateOffer() throws Exception {
        when(accountRepository.findById(1L)).thenReturn(Optional.of(testAccount));
        when(domainRepository.findById(1L)).thenReturn(Optional.of(testDomain));
        when(offerRepository.save(any(Offer.class))).thenReturn(testOffer);

        String offerJson = """
        {
            "titre": "Stage Test",
            "description": "Description test",
            "ville": "Casablanca",
            "duree": "3 mois",
            "creatorId": 1,
            "domainId": 1,
            "typeStage": "Stage obligatoire",
            "nombrePlaces": 2,
            "dateOff": "2025-01-15",
            "dateEnd": "2025-04-15"
        }
        """;

        mockMvc.perform(post("/api/offers")
                .contentType(MediaType.APPLICATION_JSON)
                .content(offerJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.titre").value("Stage Test"))
                .andExpect(jsonPath("$.etat").exists());

        verify(offerRepository, times(1)).save(any(Offer.class));
    }

    @Test
    @WithMockUser(roles = "ENTREPRISE")
    @DisplayName("Créer une offre sans creatorId")
    void testCreateOffer_MissingCreatorId() throws Exception {
        String offerJson = """
        {
            "titre": "Stage Test",
            "description": "Description",
            "duree": "3 mois",
            "domainId": 1
        }
        """;

        mockMvc.perform(post("/api/offers")
                .contentType(MediaType.APPLICATION_JSON)
                .content(offerJson))
                .andExpect(status().isBadRequest())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("créateur est requis")));

        verify(offerRepository, never()).save(any(Offer.class));
    }

    @Test
    @WithMockUser(roles = "ENTREPRISE")
    @DisplayName("Créer une offre sans domaine")
    void testCreateOffer_MissingDomain() throws Exception {
        String offerJson = """
        {
            "titre": "Stage Test",
            "description": "Description",
            "duree": "3 mois",
            "creatorId": 1
        }
        """;

        mockMvc.perform(post("/api/offers")
                .contentType(MediaType.APPLICATION_JSON)
                .content(offerJson))
                .andExpect(status().isBadRequest())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("domaine est requis")));

        verify(offerRepository, never()).save(any(Offer.class));
    }

    @Test
    @WithMockUser(roles = "ENTREPRISE")
    @DisplayName("Mettre à jour une offre")
    void testUpdateOffer() throws Exception {
        when(offerRepository.findById(1L)).thenReturn(Optional.of(testOffer));
        when(domainRepository.findById(1L)).thenReturn(Optional.of(testDomain));
        when(offerRepository.save(any(Offer.class))).thenReturn(testOffer);

        String offerJson = """
        {
            "titre": "Stage Modifié",
            "description": "Nouvelle description",
            "ville": "Rabat",
            "duree": "6 mois",
            "domainId": 1
        }
        """;

        mockMvc.perform(put("/api/offers/1")
                .contentType(MediaType.APPLICATION_JSON)
                .content(offerJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.titre").exists());

        verify(offerRepository, times(1)).save(any(Offer.class));
    }

    @Test
    @WithMockUser(roles = "ENTREPRISE")
    @DisplayName("Mettre à jour une offre inexistante")
    void testUpdateOffer_NotFound() throws Exception {
        when(offerRepository.findById(999L)).thenReturn(Optional.empty());

        String offerJson = """
        {
            "titre": "Stage Modifié",
            "description": "Description"
        }
        """;

        mockMvc.perform(put("/api/offers/999")
                .contentType(MediaType.APPLICATION_JSON)
                .content(offerJson))
                .andExpect(status().isBadRequest())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("Offre non trouvée")));

        verify(offerRepository, never()).save(any(Offer.class));
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    @DisplayName("Supprimer une offre")
    void testDeleteOffer() throws Exception {
        when(offerRepository.existsById(1L)).thenReturn(true);
        doNothing().when(offerService).deleteOffer(1L);

        mockMvc.perform(delete("/api/offers/1"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("supprimée avec succès")));

        verify(offerService, times(1)).deleteOffer(1L);
    }

    @Test
    @WithMockUser(roles = "ADMIN")
    @DisplayName("Supprimer une offre inexistante")
    void testDeleteOffer_NotFound() throws Exception {
        when(offerRepository.existsById(999L)).thenReturn(false);

        mockMvc.perform(delete("/api/offers/999"))
                .andExpect(status().isNotFound())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("Offre non trouvée")));

        verify(offerService, never()).deleteOffer(anyLong());
    }

    @Test
    @WithMockUser
    @DisplayName("Gérer une exception lors de la récupération")
    void testGetAllOffers_Exception() throws Exception {
        when(offerService.getAllOffersDto()).thenThrow(new RuntimeException("Erreur base de données"));

        mockMvc.perform(get("/api/offers"))
                .andExpect(status().isInternalServerError());

        verify(offerService, times(1)).getAllOffersDto();
    }
}