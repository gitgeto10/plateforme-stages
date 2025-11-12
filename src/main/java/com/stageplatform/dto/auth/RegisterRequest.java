/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.stageplatform.dto.auth;

/**
 *
 * @author dell
 */

public class RegisterRequest {

    private String name;
    private String city;
    private String diplomat;
    private String emailAddress;
    private String phoneNumber;
    private String login;
    private String password;
    private Long roleId;
    private Long domainId;

    public RegisterRequest() {
    }

    public RegisterRequest(String name, String city, String diplomat, String emailAddress, 
                           String phoneNumber, String login, String password, 
                           Long roleId, Long domainId) {
        this.name = name;
        this.city = city;
        this.diplomat = diplomat;
        this.emailAddress = emailAddress;
        this.phoneNumber = phoneNumber;
        this.login = login;
        this.password = password;
        this.roleId = roleId;
        this.domainId = domainId;
    }

    // --- Getters et Setters ---

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getDiplomat() {
        return diplomat;
    }

    public void setDiplomat(String diplomat) {
        this.diplomat = diplomat;
    }

    public String getEmailAddress() {
        return emailAddress;
    }

    public void setEmailAddress(String emailAddress) {
        this.emailAddress = emailAddress;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public String getLogin() {
        return login;
    }

    public void setLogin(String login) {
        this.login = login;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Long getRoleId() {
        return roleId;
    }

    public void setRoleId(Long roleId) {
        this.roleId = roleId;
    }

    public Long getDomainId() {
        return domainId;
    }

    public void setDomainId(Long domainId) {
        this.domainId = domainId;
    }
}
