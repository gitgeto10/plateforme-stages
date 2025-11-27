package com.stageplatform.service.offer;

import java.util.List;
import java.util.Map;

import com.stageplatform.dto.offer.OfferDTO;

public interface OfferService {
    List<OfferDTO> getAllOffersDto();
    OfferDTO getOfferDtoById(Long id);
    OfferDTO createOfferFromDto(OfferDTO dto);
    OfferDTO updateOfferFromDto(Long id, OfferDTO dto);
    void deleteOffer(Long id);
    List<OfferDTO> getOffersDtoByCreatorId(Long accountId);
    List<Map<String, Object>> getInternshipsByCreatorId(Long accountId);
    List<Map<String, Object>> getApplicationsByCreatorId(Long accountId);
}