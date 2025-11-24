package com.stageplatform.service.offer;

import com.stageplatform.dto.offer.OfferDTO;
import com.stageplatform.model.Offer;
import com.stageplatform.model.Account;
import com.stageplatform.model.Domain;
import com.stageplatform.repository.offer.OfferRepository;
import com.stageplatform.repository.account.AccountRepository;
import com.stageplatform.repository.domain.DomainRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class OfferServiceImpl implements OfferService {

    @Autowired
    private OfferRepository offerRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private DomainRepository domainRepository;
    
    private OfferDTO toDto(Offer o) {
    OfferDTO dto = new OfferDTO();
    dto.setId_off(o.getId_off());
    dto.setDateOff(o.getDateOff());
    dto.setDateEnd(o.getDateEnd());
    dto.setTitre(o.getTitre());          
    dto.setDescription(o.getDescription());
    dto.setVille(o.getVille());
    dto.setDuree(o.getDuree());
    dto.setFiliere(o.getFiliere());
    dto.setCompetences(o.getCompetences());
    dto.setAdresse(o.getAdresse());
    dto.setRemuneration(o.getRemuneration());
    dto.setNombrePlaces(o.getNombrePlaces());
    dto.setTypeStage(o.getTypeStage());
    if (o.getCreator() != null) {
        dto.setCreatorId(o.getCreator().getId_acc());
    }
    if (o.getDomain() != null) {
        dto.setDomainId(o.getDomain().getId());
    }

    return dto;
}
    private Offer fromDto(OfferDTO dto, Offer target) {
    if (target == null) {
        target = new Offer();
    }

    target.setId_off(dto.getId_off());

 
    target.setDateOff(dto.getDateOff());
    target.setDateEnd(dto.getDateEnd());
    target.setTitre(dto.getTitre());
    target.setDescription(dto.getDescription());
    target.setVille(dto.getVille());
    target.setDuree(dto.getDuree());
    target.setFiliere(dto.getFiliere());
    target.setCompetences(dto.getCompetences());
    target.setAdresse(dto.getAdresse());
    target.setRemuneration(dto.getRemuneration());
    target.setNombrePlaces(dto.getNombrePlaces());
    target.setTypeStage(dto.getTypeStage());

    if (dto.getCreatorId() != null) {
        Account acc = accountRepository.findById(dto.getCreatorId())
                .orElseThrow(() -> new RuntimeException("Compte créateur introuvable"));
        target.setCreator(acc);
    } else {
        target.setCreator(null);
    }

    if (dto.getDomainId() != null) {
        Domain d = domainRepository.findById(dto.getDomainId())
                .orElseThrow(() -> new RuntimeException("Domaine introuvable"));
        target.setDomain(d);
    } else {
        target.setDomain(null);
    }

    return target;
}

    @Override
    public List<OfferDTO> getAllOffersDto() {
        return offerRepository.findAll()
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    public OfferDTO getOfferDtoById(Long id) {
        Offer o = offerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Offre introuvable"));
        return toDto(o);
    }

    @Override
    public OfferDTO createOfferFromDto(OfferDTO dto) {
        Offer o = fromDto(dto, null);
        Offer saved = offerRepository.save(o);
        return toDto(saved);
    }

    @Override
    public OfferDTO updateOfferFromDto(Long id, OfferDTO dto) {
        Offer existing = offerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Offre introuvable"));
        Offer updated = fromDto(dto, existing);
        Offer saved = offerRepository.save(updated);
        return toDto(saved);
    }

    @Override
    public void deleteOffer(Long id) {
        offerRepository.deleteById(id);
    }
}