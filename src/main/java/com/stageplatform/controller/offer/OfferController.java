package com.stageplatform.controller.offer;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.stageplatform.model.Offer;
import com.stageplatform.service.offer.OfferService;

@RestController
@RequestMapping("/api/offers")
@CrossOrigin(origins = "*") // pour autoriser le frontend à accéder à l'API
public class OfferController {

    @Autowired
    private OfferService offerService;

    // GET ALL
    @GetMapping
    public List<Offer> getAllOffers() {
        return offerService.getAllOffers();
    }

    // GET BY ID
    @GetMapping("/{id}")
    public Optional<Offer> getOfferById(@PathVariable("id") Long id) {
        return offerService.getOfferById(id);
    }

    // CREATE
    @PostMapping
    public Offer createOffer(@RequestBody Offer offer) {
        return offerService.createOffer(offer);
    }

    // UPDATE
    @PutMapping("/{id}")
    public Offer updateOffer(@PathVariable("id") Long id, @RequestBody Offer offer) {
        return offerService.updateOffer(id, offer);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void deleteOffer(@PathVariable("id") Long id) {
        offerService.deleteOffer(id);
    }
}