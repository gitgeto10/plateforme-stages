package com.stageplatform.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.Date;
import java.util.List;

@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Table(name = "offer")
public class Offer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_off")
    private Long id_off;

    // ✅ CORRECTION : Date de début -> colonne date_debut
    @Temporal(TemporalType.DATE)
    @Column(name = "date_debut")
    private Date dateOff;

    // ✅ CORRECTION : Date de fin -> colonne date_fin (ou date_end selon votre BDD)
    @Temporal(TemporalType.DATE)
    @Column(name = "date_fin")  // 🔧 Changé de "date_off" à "date_fin"
    private Date dateEnd;

    @Column(name = "titre")
    private String titre;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "ville")
    private String ville;

    @Column(name = "duree")
    private String duree;

    @Column(name = "filiere")
    private String filiere;

    @Lob
    @Column(name = "competences")
    private String competences;

    @Column(name = "adresse")
    private String adresse;

    @Column(name = "remuneration")
    private String remuneration;

    @Column(name = "nombre_places")
    private Integer nombrePlaces;

    @Column(name = "type_stage")
    private String typeStage;

    @Column(name = "etat")
    private String etat = "en_attente";

    // Relation : une offre est créée par un seul compte
    @ManyToOne
    @JoinColumn(name = "creator_id")
    private Account creator;

    // Relation : une offre concerne un domaine
    @ManyToOne
    @JoinColumn(name = "domain_id")
    private Domain domain;

    // Relation : plusieurs candidatures pour une offre
    @OneToMany(mappedBy = "offer", cascade = CascadeType.ALL)
    private List<Application> applications;

    // Constructeurs
    public Offer() {}

    public Offer(Date dateOff, Date dateEnd, String description, String ville, String duree) {
        this.dateOff = dateOff;
        this.dateEnd = dateEnd;
        this.description = description;
        this.ville = ville;
        this.duree = duree;
        this.etat = "en_attente";
    }

    // Getters & Setters
    public Long getId_off() { 
        return id_off; 
    }
    
    public void setId_off(Long id_off) { 
        this.id_off = id_off; 
    }

    public String getEtat() { 
        return etat; 
    }
    
    public void setEtat(String etat) { 
        this.etat = etat; 
    }

    public String getTitre() { 
        return titre; 
    }
    
    public void setTitre(String titre) { 
        this.titre = titre; 
    }

    public Date getDateOff() { 
        return dateOff; 
    }
    
    public void setDateOff(Date dateOff) { 
        this.dateOff = dateOff; 
    }

    public Date getDateEnd() { 
        return dateEnd; 
    }
    
    public void setDateEnd(Date dateEnd) { 
        this.dateEnd = dateEnd; 
    }

    public String getDescription() { 
        return description; 
    }
    
    public void setDescription(String description) { 
        this.description = description; 
    }

    public String getVille() { 
        return ville; 
    }
    
    public void setVille(String ville) { 
        this.ville = ville; 
    }

    public String getDuree() { 
        return duree; 
    }
    
    public void setDuree(String duree) { 
        this.duree = duree; 
    }

    public Account getCreator() { 
        return creator; 
    }
    
    public void setCreator(Account creator) { 
        this.creator = creator; 
    }

    public Domain getDomain() { 
        return domain; 
    }
    
    public void setDomain(Domain domain) { 
        this.domain = domain; 
    }

    public List<Application> getApplications() { 
        return applications; 
    }
    
    public void setApplications(List<Application> applications) { 
        this.applications = applications; 
    }

    public String getFiliere() { 
        return filiere; 
    }
    
    public void setFiliere(String filiere) { 
        this.filiere = filiere; 
    }

    public String getCompetences() { 
        return competences; 
    }
    
    public void setCompetences(String competences) { 
        this.competences = competences; 
    }

    public String getAdresse() { 
        return adresse; 
    }
    
    public void setAdresse(String adresse) { 
        this.adresse = adresse; 
    }

    public String getRemuneration() { 
        return remuneration; 
    }
    
    public void setRemuneration(String remuneration) { 
        this.remuneration = remuneration; 
    }

    public Integer getNombrePlaces() { 
        return nombrePlaces; 
    }
    
    public void setNombrePlaces(Integer nombrePlaces) { 
        this.nombrePlaces = nombrePlaces; 
    }

    public String getTypeStage() { 
        return typeStage; 
    }
    
    public void setTypeStage(String typeStage) { 
        this.typeStage = typeStage; 
    }

    @Override
    public String toString() {
        return "Offer{" +
                "id_off=" + id_off +
                ", titre='" + titre + '\'' +
                ", dateOff=" + dateOff +
                ", dateEnd=" + dateEnd +
                ", etat='" + etat + '\'' +
                '}';
    }
}