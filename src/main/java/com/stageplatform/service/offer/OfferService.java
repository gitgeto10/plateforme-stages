package com.stageplatform.service.offer;

import com.stageplatform.dto.offer.OfferDTO;
import java.util.List;

public interface OfferService {
    List<OfferDTO> getAllOffersDto();
    OfferDTO getOfferDtoById(Long id);
    OfferDTO createOfferFromDto(OfferDTO dto);
    OfferDTO updateOfferFromDto(Long id, OfferDTO dto);
    void deleteOffer(Long id);
}