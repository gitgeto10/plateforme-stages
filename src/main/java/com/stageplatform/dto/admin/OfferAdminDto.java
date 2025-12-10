package com.stageplatform.dto.admin;

import java.time.LocalDateTime;

public class OfferAdminDto {
    private Long id;
    private String title;
    private String entreprise;
    private String domaine;
    private String location;
    private String duration;
    private LocalDateTime createdAt;
    private Long nombreCandidatures;

    public OfferAdminDto() {}

    public OfferAdminDto(Long id, String title, String entreprise, String domaine, String location,
                        String duration, LocalDateTime createdAt, Long nombreCandidatures) {
        this.id = id;
        this.title = title;
        this.entreprise = entreprise;
        this.domaine = domaine;
        this.location = location;
        this.duration = duration;
        this.createdAt = createdAt;
        this.nombreCandidatures = nombreCandidatures;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getEntreprise() { return entreprise; }
    public void setEntreprise(String entreprise) { this.entreprise = entreprise; }
    
    public String getDomaine() { return domaine; }
    public void setDomaine(String domaine) { this.domaine = domaine; }
    
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    
    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public Long getNombreCandidatures() { return nombreCandidatures; }
    public void setNombreCandidatures(Long nombreCandidatures) { this.nombreCandidatures = nombreCandidatures; }
}