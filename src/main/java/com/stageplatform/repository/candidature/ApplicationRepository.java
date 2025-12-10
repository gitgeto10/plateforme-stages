package com.stageplatform.repository.candidature;

import com.stageplatform.model.Application;
import com.stageplatform.model.Account;
import com.stageplatform.model.Offer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    
    @Query("SELECT a FROM Application a LEFT JOIN FETCH a.account acc LEFT JOIN FETCH a.offer WHERE acc.id = :accountId")
    List<Application> findByAccountId(@Param("accountId") Long accountId);
    
    @Query("SELECT a FROM Application a LEFT JOIN FETCH a.account acc LEFT JOIN FETCH a.offer o WHERE acc.id = :accountId AND a.validate = :validate")
    List<Application> findByAccountIdAndValidate(@Param("accountId") Long accountId, @Param("validate") boolean validate);
    
    @Query("SELECT a FROM Application a LEFT JOIN FETCH a.account acc LEFT JOIN FETCH a.offer WHERE a.id = :id")
    Application findByIdWithRelations(@Param("id") Long id);
    
    @Query("SELECT a FROM Application a LEFT JOIN FETCH a.account acc LEFT JOIN FETCH a.offer o WHERE o.id_off = :offerId")
    List<Application> findByOfferId(@Param("offerId") Long offerId);
    
    @Query("SELECT COUNT(a) > 0 FROM Application a WHERE a.account.id = :accountId AND a.offer.id_off = :offerId")
    boolean existsByAccountIdAndOfferId(@Param("accountId") Long accountId, @Param("offerId") Long offerId);
    
    @Query("SELECT a FROM Application a LEFT JOIN FETCH a.account acc LEFT JOIN FETCH a.offer o WHERE o.id_off = :offerId AND a.validate = :validate")
    List<Application> findByOfferIdAndValidate(@Param("offerId") Long offerId, @Param("validate") boolean validate);
    
    @Query("SELECT a FROM Application a " +
           "LEFT JOIN FETCH a.account acc " +
           "LEFT JOIN FETCH a.offer o " +
           "WHERE acc.id = :accountId AND o.id_off = :offerId")
    Application findByAccountIdAndOfferId(@Param("accountId") Long accountId, 
                                        @Param("offerId") Long offerId);
    
    // CORRECTION ICI : Utiliser 'id' au lieu de 'id_acc'
    @Query("SELECT a FROM Application a " +
           "LEFT JOIN FETCH a.account acc " +
           "LEFT JOIN FETCH acc.user " +
           "LEFT JOIN FETCH a.offer o " +
           "LEFT JOIN FETCH o.creator c " +
           "WHERE c.id = :entrepriseId " +
           "ORDER BY a.id DESC")
    List<Application> findByOffer_Creator_IdAcc(@Param("entrepriseId") Long entrepriseId);

    @Modifying
    @Query("DELETE FROM Application a WHERE a.account = :account")
    void deleteByAccount(@Param("account") Account account);
    
    @Modifying
    @Query("DELETE FROM Application a WHERE a.offer = :offer")
    void deleteByOffer(@Param("offer") Offer offer);
 
    @Query("SELECT COUNT(a) FROM Application a WHERE a.offer.id_off = :offerId")
    long countByOfferId(@Param("offerId") Long offerId);
}