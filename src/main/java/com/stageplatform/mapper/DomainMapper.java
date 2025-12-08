package com.stageplatform.mapper;

import com.stageplatform.dto.DomainDTO;
import com.stageplatform.model.Domain;
import org.springframework.stereotype.Component;

@Component
public class DomainMapper {
    
    public DomainDTO toDto(Domain domain) {
        if (domain == null) {
            return null;
        }
        
        DomainDTO dto = new DomainDTO();
        dto.setId(domain.getId());
        dto.setName(domain.getName());
        dto.setDescription(domain.getDescription());
        
        return dto;
    }
    
    public Domain toEntity(DomainDTO dto) {
        if (dto == null) {
            return null;
        }
        
        Domain domain = new Domain();
        domain.setId(dto.getId());
        domain.setName(dto.getName());
        domain.setDescription(dto.getDescription());
        
        return domain;
    }
}
