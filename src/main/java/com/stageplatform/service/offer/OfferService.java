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
    
    /**
     * Met à jour le statut d'une candidature (acceptée/refusée)
     * @param applicationId ID de la candidature
     * @param validate true pour accepter, false pour refuser
     * @return true si la mise à jour a réussi, false sinon
     */
    boolean updateApplicationStatus(Long applicationId, boolean validate);
    boolean updateApplicationStatusByOwner(Long applicationId, boolean validate, Long ownerAccountId);
    
    /**
     * Récupère les offres auxquelles l'étudiant n'a pas encore postulé
     * @param studentId ID de l'étudiant
     * @return Liste des offres non postulées
     */
    List<OfferDTO> getNonAppliedOffersByStudentId(Long studentId);
}