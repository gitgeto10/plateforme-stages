package com.stageplatform.controller.offer;

import java.util.List;
import java.util.Map;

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

import com.stageplatform.dto.offer.OfferDTO;
import com.stageplatform.service.offer.OfferService;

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

    // GET BY CREATOR (DTO)
    @GetMapping("/creator/{accountId}")
    public List<OfferDTO> getOffersByCreator(@PathVariable("accountId") Long accountId) {
        return offerService.getOffersDtoByCreatorId(accountId);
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

// Nested RestController for internships at /api/internships path
@RestController
@RequestMapping("/api/internships")
@CrossOrigin(origins = "*")
class InternshipController {

    @Autowired
    private OfferService offerService;

    @GetMapping("/creator/{accountId}")
    public List<Map<String, Object>> getInternshipsByCreator(@PathVariable("accountId") Long accountId) {
        return offerService.getInternshipsByCreatorId(accountId);
    }
}

// Nested RestController for applications/candidatures at /api/entreprise/candidatures path
@RestController
@RequestMapping("/api/entreprise")
@CrossOrigin(origins = "*")
class ApplicationController {

    @Autowired
    private OfferService offerService;

    @GetMapping("/candidatures/{accountId}")
    public List<Map<String, Object>> getApplicationsByCreator(@PathVariable("accountId") Long accountId) {
        return offerService.getApplicationsByCreatorId(accountId);
    }

    @GetMapping("/candidatures")
    public List<Map<String, Object>> getApplicationsByCreatorFromQuery(@org.springframework.web.bind.annotation.RequestParam Long accountId) {
        return offerService.getApplicationsByCreatorId(accountId);
    }
}