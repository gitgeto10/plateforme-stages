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

import com.stageplatform.model.Offer;

public interface OfferService {
    List<Offer> getAllOffers();
    Optional<Offer> getOfferById(Long id);
    Offer createOffer(Offer offer);
    Offer updateOffer(Long id, Offer updatedOffer);
    void deleteOffer(Long id);
}