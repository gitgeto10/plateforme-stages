package com.stageplatform.controller;

import com.stageplatform.model.Account;
import com.stageplatform.model.Role;
import com.stageplatform.model.User;

public class SimpleAccountDto {
    private Long id_acc;
    private String login;
    private SimpleUserDto user;
    private SimpleRoleDto role;

    public Long getId_acc() { return id_acc; }
    public void setId_acc(Long id_acc) { this.id_acc = id_acc; }

    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }

    public SimpleUserDto getUser() { return user; }
    public void setUser(SimpleUserDto user) { this.user = user; }

    public SimpleRoleDto getRole() { return role; }
    public void setRole(SimpleRoleDto role) { this.role = role; }

    public static SimpleAccountDto fromAccount(Account account) {
        SimpleAccountDto dto = new SimpleAccountDto();
        dto.setId_acc(account.getId_acc());
        dto.setLogin(account.getLogin());

        User u = account.getUser();
        if (u != null) {
            SimpleUserDto su = new SimpleUserDto();
            su.setId(u.getId());
            su.setName(u.getName());
            su.setEmailAddress(u.getEmailAddress());
            su.setPhoneNumber(u.getPhoneNumber());
            su.setDiplomat(u.getDiplomat());
            dto.setUser(su);
        }

        Role r = account.getRole();
        if (r != null) {
            SimpleRoleDto sr = new SimpleRoleDto();
            sr.setId_role(r.getId_role());
            sr.setName(r.getName());
            dto.setRole(sr);
        }

        return dto;
    }

    public static class SimpleUserDto {
        private Long id;
        private String name;
        private String emailAddress;
        private String phoneNumber;
        private String diplomat;

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }

        public String getEmailAddress() { return emailAddress; }
        public void setEmailAddress(String emailAddress) { this.emailAddress = emailAddress; }

        public String getPhoneNumber() { return phoneNumber; }
        public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }

        public String getDiplomat() { return diplomat; }
        public void setDiplomat(String diplomat) { this.diplomat = diplomat; }
    }

    public static class SimpleRoleDto {
        private Long id_role;
        private String name;

        public Long getId_role() { return id_role; }
        public void setId_role(Long id_role) { this.id_role = id_role; }

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
    }
}
