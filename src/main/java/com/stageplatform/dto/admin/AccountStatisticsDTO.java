package com.stageplatform.dto.admin;

public class AccountStatisticsDTO {
    private long total;
    private long active;
    private long students;
    private long companies;
    private long admins;

    public AccountStatisticsDTO() {}

    public AccountStatisticsDTO(long total, long active, long students, long companies, long admins) {
        this.total = total;
        this.active = active;
        this.students = students;
        this.companies = companies;
        this.admins = admins;
    }

    // Getters et Setters
    public long getTotal() { return total; }
    public void setTotal(long total) { this.total = total; }
    
    public long getActive() { return active; }
    public void setActive(long active) { this.active = active; }
    
    public long getStudents() { return students; }
    public void setStudents(long students) { this.students = students; }
    
    public long getCompanies() { return companies; }
    public void setCompanies(long companies) { this.companies = companies; }
    
    public long getAdmins() { return admins; }
    public void setAdmins(long admins) { this.admins = admins; }
}