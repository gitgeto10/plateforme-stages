package com.stageplatform.controller.offer;

import com.stageplatform.dto.offer.OfferDTO;
import com.stageplatform.service.offer.OfferService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/offers")
@CrossOrigin(origins = "*")
public class OfferController {

    @Autowired
    private OfferService offerService;

    // GET ALL (renvoie DTO)
    @GetMapping
    public List<OfferDTO> getAllOffers() {
        return offerService.getAllOffersDto();
    }

    // GET BY ID (DTO)
    @GetMapping("/{id}")
    public OfferDTO getOfferById(@PathVariable("id") Long id) {
        return offerService.getOfferDtoById(id);
    }

    // CREATE (DTO en entrée/sortie)
    @PostMapping
    public OfferDTO createOffer(@RequestBody OfferDTO dto) {
        return offerService.createOfferFromDto(dto);
    }

    // UPDATE
    @PutMapping("/{id}")
    public OfferDTO updateOffer(@PathVariable("id") Long id, @RequestBody OfferDTO dto) {
        return offerService.updateOfferFromDto(id, dto);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void deleteOffer(@PathVariable("id") Long id) {
        offerService.deleteOffer(id);
    }
}