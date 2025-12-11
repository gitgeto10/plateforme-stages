package com.stageplatform.repository;

import com.stageplatform.model.Offer;
import com.stageplatform.repository.offer.OfferRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@DisplayName("Tests du repository OfferRepository")
class OfferRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private OfferRepository offerRepository;

    @Test
    @DisplayName("Sauvegarder une offre")
    void testSaveOffer() {
        Offer offer = new Offer();
        offer.setTitre("Stage Test");
        offer.setDescription("Description test");
        offer.setEtat("en_attente");

        Offer saved = offerRepository.save(offer);

        assertNotNull(saved.getId_off());
        assertEquals("Stage Test", saved.getTitre());
        assertEquals("en_attente", saved.getEtat());
    }

    @Test
    @DisplayName("Trouver une offre par ID")
    void testFindById() {
        Offer offer = new Offer();
        offer.setTitre("Stage Test");
        offer.setEtat("en_attente");
        entityManager.persist(offer);
        entityManager.flush();

        Optional<Offer> found = offerRepository.findById(offer.getId_off());

        assertTrue(found.isPresent());
        assertEquals("Stage Test", found.get().getTitre());
    }

    @Test
    @DisplayName("Trouver toutes les offres")
    void testFindAll() {
        Offer offer1 = new Offer();
        offer1.setTitre("Stage 1");
        offer1.setEtat("en_attente");
        entityManager.persist(offer1);

        Offer offer2 = new Offer();
        offer2.setTitre("Stage 2");
        offer2.setEtat("en_attente");
        entityManager.persist(offer2);
        entityManager.flush();

        List<Offer> offers = offerRepository.findAll();

        assertTrue(offers.size() >= 2);
    }

    @Test
    @DisplayName("Supprimer une offre")
    void testDeleteOffer() {
        Offer offer = new Offer();
        offer.setTitre("Stage à supprimer");
        offer.setEtat("en_attente");
        entityManager.persist(offer);
        entityManager.flush();
        Long id = offer.getId_off();

        offerRepository.deleteById(id);

        Optional<Offer> deleted = offerRepository.findById(id);
        assertFalse(deleted.isPresent());
    }

    @Test
    @DisplayName("Trouver les offres validées")
    void testFindByEtatValide() {
        Offer offer = new Offer();
        offer.setTitre("Stage validé");
        offer.setEtat("validé");
        entityManager.persist(offer);
        entityManager.flush();

        List<Offer> offers = offerRepository.findByEtat("validé");

        assertFalse(offers.isEmpty());
        assertTrue(offers.stream().allMatch(o -> "validé".equals(o.getEtat())));
    }
}