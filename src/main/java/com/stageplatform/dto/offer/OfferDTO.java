package com.stageplatform.dto.offer;

import java.util.Date;

/**
 * DTO pour l'entité Offer
 * Utilisé pour le transfert de données entre le client et le serveur
 */
public class OfferDTO {
    private Long id_off;
    private String titre;
    private String description;
    private String ville;
    private String duree;
    private String filiere;
    private String competences;
    private String adresse;
    private String remuneration;
    private Integer nombrePlaces;
    private String typeStage;
    private Date dateOff;
    private Date dateEnd;
    private Long creatorId;
    private Long domainId;
    private String etat;

    public OfferDTO() {}

    public Long getId_off() { return id_off; }
    public void setId_off(Long id_off) { this.id_off = id_off; }
    public String getTitre() { return titre; }
    public void setTitre(String titre) { this.titre = titre; }
    public Date getDateOff() { return dateOff; }
    public void setDateOff(Date dateOff) { this.dateOff = dateOff; }

    public Date getDateEnd() { return dateEnd; }
    public void setDateEnd(Date dateEnd) { this.dateEnd = dateEnd; }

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
     public String getFiliere() { return filiere; }
    public void setFiliere(String filiere) { this.filiere = filiere; }

    public String getCompetences() { return competences; }
    public void setCompetences(String competences) { this.competences = competences; }

    public String getAdresse() { return adresse; }
    public void setAdresse(String adresse) { this.adresse = adresse; }

    public String getRemuneration() { return remuneration; }
    public void setRemuneration(String remuneration) { this.remuneration = remuneration; }

    public Integer getNombrePlaces() { return nombrePlaces; }
    public void setNombrePlaces(Integer nombrePlaces) { this.nombrePlaces = nombrePlaces; }

    public String getTypeStage() { return typeStage; }
    public void setTypeStage(String typeStage) { this.typeStage = typeStage; }
    
    public String getEtat() { return etat; }
    public void setEtat(String etat) { this.etat = etat; }
    
    @Override
    public String toString() {
        return "OfferDTO{" +
                "id_off=" + id_off +
                ", titre='" + titre + '\'' +
                ", description='" + description + '\'' +
                ", ville='" + ville + '\'' +
                ", duree='" + duree + '\'' +
                ", filiere='" + filiere + '\'' +
                ", competences='" + competences + '\'' +
                ", adresse='" + adresse + '\'' +
                ", remuneration='" + remuneration + '\'' +
                ", nombrePlaces=" + nombrePlaces +
                ", typeStage='" + typeStage + '\'' +
                ", dateOff=" + dateOff +
                ", dateEnd=" + dateEnd +
                ", creatorId=" + creatorId +
                ", domainId=" + domainId +
                ", etat='" + etat + '\'' +
                '}';
    }
}
