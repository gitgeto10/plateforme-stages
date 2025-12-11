package com.stageplatform.repository;

import com.stageplatform.model.Application;
import com.stageplatform.model.Account;
import com.stageplatform.model.Offer;
import com.stageplatform.repository.candidature.ApplicationRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@DisplayName("Tests du repository ApplicationRepository")
class ApplicationRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Test
    @DisplayName("Sauvegarder une candidature")
    void testSaveApplication() {
        Application app = new Application();
        app.setValidate(null); // En attente
        app.setMessage("Lettre de motivation");

        Application saved = applicationRepository.save(app);

        assertNotNull(saved.getId());
        assertNull(saved.getValidate());
        assertEquals("Lettre de motivation", saved.getMessage());
    }

    @Test
    @DisplayName("Trouver candidatures par compte")
    void testFindByAccountId() {
        // Créer un compte de test
        Account account = new Account();
        account.setLogin("etudiant_test");
        account.setPassword("password");
        entityManager.persist(account);

        // Créer une offre de test
        Offer offer = new Offer();
        offer.setTitre("Stage test");
        offer.setEtat("en_attente");
        entityManager.persist(offer);

        // Créer une candidature
        Application app = new Application();
        app.setAccount(account);
        app.setOffer(offer);
        app.setValidate(null);
        app.setMessage("Test");
        entityManager.persist(app);
        entityManager.flush();

        List<Application> applications = applicationRepository.findByAccountId(account.getId());

        assertFalse(applications.isEmpty());
        assertEquals(account.getId(), applications.get(0).getAccount().getId());
    }

    @Test
    @DisplayName("Trouver candidatures par offre")
    void testFindByOfferId() {
        // Créer une offre de test
        Offer offer = new Offer();
        offer.setTitre("Stage test");
        offer.setEtat("en_attente");
        entityManager.persist(offer);

        // Créer une candidature
        Application app = new Application();
        app.setOffer(offer);
        app.setValidate(null);
        app.setMessage("Test");
        entityManager.persist(app);
        entityManager.flush();

        List<Application> applications = applicationRepository.findByOfferId(offer.getId_off());

        assertFalse(applications.isEmpty());
        assertEquals(offer.getId_off(), applications.get(0).getOffer().getId_off());
    }

    @Test
    @DisplayName("Vérifier l'existence d'une candidature")
    void testExistsByAccountIdAndOfferId() {
        // Créer un compte
        Account account = new Account();
        account.setLogin("etudiant_test");
        account.setPassword("password");
        entityManager.persist(account);

        // Créer une offre
        Offer offer = new Offer();
        offer.setTitre("Stage test");
        offer.setEtat("en_attente");
        entityManager.persist(offer);

        // Créer une candidature
        Application app = new Application();
        app.setAccount(account);
        app.setOffer(offer);
        app.setValidate(null);
        entityManager.persist(app);
        entityManager.flush();

        boolean exists = applicationRepository.existsByAccountIdAndOfferId(
            account.getId(), offer.getId_off());

        assertTrue(exists);
    }

    @Test
    @DisplayName("Trouver candidatures validées par compte")
    void testFindByAccountIdAndValidate() {
        // Créer un compte
        Account account = new Account();
        account.setLogin("etudiant_test");
        account.setPassword("password");
        entityManager.persist(account);

        // Créer une offre
        Offer offer = new Offer();
        offer.setTitre("Stage test");
        offer.setEtat("validé");
        entityManager.persist(offer);

        // Créer une candidature acceptée
        Application app = new Application();
        app.setAccount(account);
        app.setOffer(offer);
        app.setValidate(true);
        app.setMessage("Test");
        entityManager.persist(app);
        entityManager.flush();

        List<Application> applications = applicationRepository.findByAccountIdAndValidate(
            account.getId(), true);

        assertFalse(applications.isEmpty());
        assertTrue(applications.get(0).getValidate());
    }
}