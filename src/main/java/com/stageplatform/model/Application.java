package com.stageplatform.model;

import jakarta.persistence.*;

@Entity
@Table(name = "application")
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // IMPORTANT: Boolean (objet) au lieu de boolean (primitif)
    // null = en attente, true = accepté, false = refusé
    private Boolean validate;
    
    private String message;

    @ManyToOne
    @JoinColumn(name = "offer_id")
    private Offer offer;

    @ManyToOne
    @JoinColumn(name = "account_id")
    private Account account;
    
    private String cvPath;

    public Application() {}

    public Application(Boolean validate, String message) {
        this.validate = validate;
        this.message = message;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Boolean getValidate() { return validate; }
    public void setValidate(Boolean validate) { this.validate = validate; }
    
    // Méthodes utilitaires
    public boolean isAccepted() {
        return validate != null && validate == true;
    }
    
    public boolean isRejected() {
        return validate != null && validate == false;
    }
    
    public boolean isPending() {
        return validate == null;
    }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public Offer getOffer() { return offer; }
    public void setOffer(Offer offer) { this.offer = offer; }

    public Account getAccount() { return account; }
    public void setAccount(Account account) { this.account = account; }
    
    public String getCvPath() { return cvPath; }
    public void setCvPath(String cvPath) { this.cvPath = cvPath; }
}