/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.stageplatform.service.offer;

/**
 *
 * @author pc
 */

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stageplatform.model.Offer;
import com.stageplatform.repository.offer.OfferRepository;

@Service
public class OfferServiceImpl implements OfferService {

    @Autowired
    private OfferRepository offerRepository;

    @Override
    public List<Offer> getAllOffers() {
        return offerRepository.findAll();
    }

    @Override
    public Optional<Offer> getOfferById(Long id) {
        return offerRepository.findById(id);
    }

    @Override
    public Offer createOffer(Offer offer) {
        return offerRepository.save(offer);
    }

    @Override
public Offer updateOffer(Long id, Offer updatedOffer) {
    return offerRepository.findById(id)
            .map(offer -> {
                offer.setDateOff(updatedOffer.getDateOff());
                offer.setDateEnd(updatedOffer.getDateEnd());
                offer.setDescription(updatedOffer.getDescription());
                offer.setVille(updatedOffer.getVille());
                offer.setDuree(updatedOffer.getDuree());
                offer.setCreator(updatedOffer.getCreator());
                offer.setDomain(updatedOffer.getDomain());
                return offerRepository.save(offer);
            })
            .orElseThrow(() -> new RuntimeException("Offre non trouvée avec id " + id));
}
    @Override
    public void deleteOffer(Long id) {
        offerRepository.deleteById(id);
    }
}