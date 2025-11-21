package com.stageplatform.controller.dto;

public class EnterpriseAdminDto {
    private Long id;
    private String nomEntreprise;
    private String secteurActivite;
    private ContactDto contact;
    private int nombreOffres;
    private int nombreStagesActifs;
    private String dateInscription;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNomEntreprise() { return nomEntreprise; }
    public void setNomEntreprise(String nomEntreprise) { this.nomEntreprise = nomEntreprise; }

    public String getSecteurActivite() { return secteurActivite; }
    public void setSecteurActivite(String secteurActivite) { this.secteurActivite = secteurActivite; }

    public ContactDto getContact() { return contact; }
    public void setContact(ContactDto contact) { this.contact = contact; }

    public int getNombreOffres() { return nombreOffres; }
    public void setNombreOffres(int nombreOffres) { this.nombreOffres = nombreOffres; }

    public int getNombreStagesActifs() { return nombreStagesActifs; }
    public void setNombreStagesActifs(int nombreStagesActifs) { this.nombreStagesActifs = nombreStagesActifs; }

    public String getDateInscription() { return dateInscription; }
    public void setDateInscription(String dateInscription) { this.dateInscription = dateInscription; }

    public static class ContactDto {
        private String nom;
        private String prenom;
        private String email;
        private String telephone;

        public String getNom() { return nom; }
        public void setNom(String nom) { this.nom = nom; }

        public String getPrenom() { return prenom; }
        public void setPrenom(String prenom) { this.prenom = prenom; }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public String getTelephone() { return telephone; }
        public void setTelephone(String telephone) { this.telephone = telephone; }
    }
}
