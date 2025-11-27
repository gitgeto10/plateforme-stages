/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.stageplatform.repository.candidature;

/**
 *
 * @author dell
 */

import com.stageplatform.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    @Query("SELECT a FROM Application a LEFT JOIN FETCH a.account acc LEFT JOIN FETCH a.offer WHERE acc.id_acc = :accountId")
    List<Application> findByAccountId(@Param("accountId") Long accountId);
    
    @Query("SELECT a FROM Application a LEFT JOIN FETCH a.account LEFT JOIN FETCH a.offer WHERE a.id = :id")
    Application findByIdWithRelations(@Param("id") Long id);
}
