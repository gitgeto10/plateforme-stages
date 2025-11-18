/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.stageplatform.dto.offer;

/**
 *
 * @author pc
 */

import java.util.Date;

public class OfferDTO {
    private Long id_off;
    private Date dateOff;
    private String description;
    private String ville;
    private String duree;
    private Long creatorId;
    private Long domainId;

    public OfferDTO() {}

    public OfferDTO(Long id_off, Date dateOff, String description, String ville, String duree, Long creatorId, Long domainId) {
        this.id_off = id_off;
        this.dateOff = dateOff;
        this.description = description;
        this.ville = ville;
        this.duree = duree;
        this.creatorId = creatorId;
        this.domainId = domainId;
    }

    // Getters & Setters
    public Long getId_off() { return id_off; }
    public void setId_off(Long id_off) { this.id_off = id_off; }

    public Date getDateOff() { return dateOff; }
    public void setDateOff(Date dateOff) { this.dateOff = dateOff; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getVille() { return ville; }
    public void setVille(String ville) { this.ville = ville; }

    public String getDuree() { return duree; }
    public void setDuree(String duree) { this.duree = duree; }

    public Long getCreatorId() { return creatorId; }
    public void setCreatorId(Long creatorId) { this.creatorId = creatorId; }

    public Long getDomainId() { return domainId; }
    public void setDomainId(Long domainId) { this.domainId = domainId; }
}
