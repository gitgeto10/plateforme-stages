package com.stageplatform.controller.dto;

public class OfferAdminDto {
    private Long id;
    private String titre;
    private String description;
    private String entrepriseNom;
    private String filiere;
    private String duree;
    private String ville;
    private String dateDebut;
    private int nombreCandidatures;
    private String statut;
    private String dateCreation;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitre() { return titre; }
    public void setTitre(String titre) { this.titre = titre; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getEntrepriseNom() { return entrepriseNom; }
    public void setEntrepriseNom(String entrepriseNom) { this.entrepriseNom = entrepriseNom; }

    public String getFiliere() { return filiere; }
    public void setFiliere(String filiere) { this.filiere = filiere; }

    public String getDuree() { return duree; }
    public void setDuree(String duree) { this.duree = duree; }

    public String getVille() { return ville; }
    public void setVille(String ville) { this.ville = ville; }

    public String getDateDebut() { return dateDebut; }
    public void setDateDebut(String dateDebut) { this.dateDebut = dateDebut; }

    public int getNombreCandidatures() { return nombreCandidatures; }
    public void setNombreCandidatures(int nombreCandidatures) { this.nombreCandidatures = nombreCandidatures; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    public String getDateCreation() { return dateCreation; }
    public void setDateCreation(String dateCreation) { this.dateCreation = dateCreation; }
}
