/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.stageplatform.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "role")
public class Role {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_role;

    private String name;

    // Relation : un rôle peut être associé à plusieurs comptes
    @OneToMany(mappedBy = "role")
    private List<Account> accounts;

    public Role() {}

    public Role(String name) {
        this.name = name;
    }

    public Long getId_role() { return id_role; }
    public void setId_role(Long id_role) { this.id_role = id_role; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public List<Account> getAccounts() { return accounts; }
    public void setAccounts(List<Account> accounts) { this.accounts = accounts; }
}
