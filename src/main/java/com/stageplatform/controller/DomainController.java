package com.stageplatform.controller;

import com.stageplatform.dto.DomainDTO;
import com.stageplatform.mapper.DomainMapper;
import com.stageplatform.model.Domain;
import com.stageplatform.repository.domain.DomainRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/domains")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true", 
    allowedHeaders = "*", 
    methods = {RequestMethod.GET, RequestMethod.OPTIONS})
public class DomainController {

    @Autowired
    private DomainRepository domainRepository;
    
    @Autowired
    private DomainMapper domainMapper;

    @GetMapping
    public ResponseEntity<List<DomainDTO>> getAllDomains() {
        List<Domain> domains = domainRepository.findAll();
        List<DomainDTO> domainDTOs = domains.stream()
                .map(domain -> domainMapper.toDto(domain))
                .collect(Collectors.toList());
        return ResponseEntity.ok(domainDTOs);
    }
}
