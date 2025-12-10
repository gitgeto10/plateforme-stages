package com.stageplatform.dto.candidature;

public class CandidatureRequest {
    private Long id;
    private Boolean validate; // ✅ Boolean au lieu de boolean
    private String message;
    private String cvPath;
    private Long offerId;
    private Long accountId;

    public CandidatureRequest() {}

    // Getters & setters
    public Long getId() { 
        return id; 
    }
    
    public void setId(Long id) { 
        this.id = id; 
    }

    public Boolean getValidate() { 
        return validate; 
    }
    
    public void setValidate(Boolean validate) { 
        this.validate = validate; 
    }
    
    // Méthode utilitaire pour compatibilité
    public boolean isValidate() { 
        return validate != null && validate; 
    }

    public String getMessage() { 
        return message; 
    }
    
    public void setMessage(String message) { 
        this.message = message; 
    }

    public String getCvPath() { 
        return cvPath; 
    }
    
    public void setCvPath(String cvPath) { 
        this.cvPath = cvPath; 
    }

    public Long getOfferId() { 
        return offerId; 
    }
    
    public void setOfferId(Long offerId) { 
        this.offerId = offerId; 
    }

    public Long getAccountId() { 
        return accountId; 
    }
    
    public void setAccountId(Long accountId) { 
        this.accountId = accountId; 
    }
}