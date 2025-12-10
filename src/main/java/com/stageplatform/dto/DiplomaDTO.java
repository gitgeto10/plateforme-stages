package com.stageplatform.dto;

public class DiplomaDTO {
    private String value;
    private String label;
    private String roleType; // "student" ou "entreprise"

    public DiplomaDTO() {}

    public DiplomaDTO(String value, String label, String roleType) {
        this.value = value;
        this.label = label;
        this.roleType = roleType;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public String getLabel() {
        return label;
    }

    public void setLabel(String label) {
        this.label = label;
    }

    public String getRoleType() {
        return roleType;
    }

    public void setRoleType(String roleType) {
        this.roleType = roleType;
    }
}