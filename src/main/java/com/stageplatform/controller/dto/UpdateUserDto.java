package com.stageplatform.controller.dto;

public class UpdateUserDto {
    private String name;
    private String phone;
    private String email;
    private String city;
    private String diplomat;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getDiplomat() { return diplomat; }
    public void setDiplomat(String diplomat) { this.diplomat = diplomat; }
}
