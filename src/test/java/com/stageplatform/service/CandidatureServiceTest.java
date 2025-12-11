package com.stageplatform.service;

import com.stageplatform.model.Application;
import com.stageplatform.model.Account;
import com.stageplatform.model.Offer;
import com.stageplatform.repository.candidature.ApplicationRepository;
import com.stageplatform.repository.account.AccountRepository;
import com.stageplatform.repository.offer.OfferRepository;
import com.stageplatform.service.candidature.CandidatureService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.api.io.TempDir;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Path;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("Tests du service Candidature")
class CandidatureServiceTest {

    @Mock
    private ApplicationRepository applicationRepository;

    @Mock
    private AccountRepository accountRepository;

    @Mock
    private OfferRepository offerRepository;

    @Mock
    private MultipartFile mockCvFile;

    @TempDir
    Path tempDir;

    private CandidatureService candidatureService;
    private Application testApplication;
    private Account testAccount;
    private Offer testOffer;

    @BeforeEach
    void setUp() {
        candidatureService = new CandidatureService(
            applicationRepository,
            accountRepository,
            offerRepository,
            tempDir.toString()
        );

        testAccount = new Account();
        testAccount.setId(1L);
        testAccount.setLogin("test_student");

        testOffer = new Offer();
        testOffer.setId_off(1L);
        testOffer.setTitre("Stage Test");

        testApplication = new Application();
        testApplication.setId(1L);
        testApplication.setAccount(testAccount);
        testApplication.setOffer(testOffer);
        testApplication.setValidate(null);
        testApplication.setMessage("Lettre de motivation");
    }

    @Test
    @DisplayName("Récupérer les candidatures par compte")
    void testGetCandidaturesByAccountId() {
        when(applicationRepository.findByAccountId(1L))
            .thenReturn(Arrays.asList(testApplication));

        List<Application> result = candidatureService.getCandidaturesByAccountId(1L);

        assertNotNull(result);
        assertEquals(1, result.size());
        assertEquals(1L, result.get(0).getAccount().getId());
        verify(applicationRepository, times(1)).findByAccountId(1L);
    }

    @Test
    @DisplayName("Récupérer les candidatures par offre")
    void testGetCandidaturesByOfferId() {
        when(applicationRepository.findByOfferId(1L))
            .thenReturn(Arrays.asList(testApplication));

        List<Application> result = candidatureService.getCandidaturesByOfferId(1L);
        
        assertNotNull(result);
        assertEquals(1, result.size());
        assertEquals(1L, result.get(0).getOffer().getId_off());
        verify(applicationRepository, times(1)).findByOfferId(1L);
    }

    @Test
    @DisplayName("Récupérer une candidature par ID")
    void testGetCandidatureById() {
        when(applicationRepository.findById(1L))
            .thenReturn(Optional.of(testApplication));

        Application result = candidatureService.getCandidatureById(1L);

        assertNotNull(result);
        assertEquals(1L, result.getId());
        verify(applicationRepository, times(1)).findById(1L);
    }

    @Test
    @DisplayName("Récupérer les candidatures validées")
    void testGetCandidaturesValideesParEtudiant() {
        testApplication.setValidate(true);
        when(applicationRepository.findByAccountIdAndValidate(1L, true))
            .thenReturn(Arrays.asList(testApplication));

        List<Application> result = candidatureService.getCandidaturesValideesParEtudiant(1L);

        assertNotNull(result);
        assertEquals(1, result.size());
        assertTrue(result.get(0).getValidate());
        verify(applicationRepository, times(1)).findByAccountIdAndValidate(1L, true);
    }

    @Test
    @DisplayName("Postuler avec succès")
    void testPostulerSuccess() throws IOException {
        when(mockCvFile.isEmpty()).thenReturn(false);
        when(mockCvFile.getOriginalFilename()).thenReturn("cv_test.pdf");
        doAnswer(invocation -> {
            File file = invocation.getArgument(0);
            file.createNewFile();
            return null;
        }).when(mockCvFile).transferTo(any(File.class));

        when(accountRepository.findById(1L)).thenReturn(Optional.of(testAccount));
        when(offerRepository.findById(1L)).thenReturn(Optional.of(testOffer));
        when(applicationRepository.existsByAccountIdAndOfferId(1L, 1L)).thenReturn(false);
        when(applicationRepository.save(any(Application.class))).thenReturn(testApplication);

        Application result = candidatureService.postuler("Ma lettre de motivation", 1L, 1L, mockCvFile);

        assertNotNull(result);
        verify(applicationRepository, times(1)).save(any(Application.class));
    }

    @Test
    @DisplayName("Postuler - Fichier CV vide")
    void testPostulerEmptyFile() {
        when(mockCvFile.isEmpty()).thenReturn(true);

        assertThrows(IllegalArgumentException.class,
            () -> candidatureService.postuler("Message", 1L, 1L, mockCvFile));
    }

    @Test
    @DisplayName("Postuler - Candidature déjà existante")
    void testPostulerCandidatureExistante() {
        // ✅ CORRECTION: Supprimez le stub de getOriginalFilename() car il n'est jamais appelé
        when(mockCvFile.isEmpty()).thenReturn(false);
        when(accountRepository.findById(1L)).thenReturn(Optional.of(testAccount));
        when(offerRepository.findById(1L)).thenReturn(Optional.of(testOffer));
        when(applicationRepository.existsByAccountIdAndOfferId(1L, 1L)).thenReturn(true);

        assertThrows(IllegalStateException.class,
            () -> candidatureService.postuler("Message", 1L, 1L, mockCvFile));
    }

    @Test
    @DisplayName("Accepter une candidature")
    void testAccepterCandidature() {
        when(applicationRepository.findById(1L)).thenReturn(Optional.of(testApplication));
        when(applicationRepository.save(any(Application.class))).thenAnswer(invocation -> {
            Application app = invocation.getArgument(0);
            app.setValidate(true);
            return app;
        });

        Application result = candidatureService.accepterCandidature(1L);

        assertNotNull(result);
        assertTrue(result.getValidate());
        verify(applicationRepository, times(1)).save(any(Application.class));
    }

    @Test
    @DisplayName("Refuser une candidature")
    void testRefuserCandidature() {
        when(applicationRepository.findById(1L)).thenReturn(Optional.of(testApplication));
        when(applicationRepository.save(any(Application.class))).thenAnswer(invocation -> {
            Application app = invocation.getArgument(0);
            app.setValidate(false);
            return app;
        });

        Application result = candidatureService.refuserCandidature(1L);

        assertNotNull(result);
        assertFalse(result.getValidate());
        verify(applicationRepository, times(1)).save(any(Application.class));
    }
}