package com.stageplatform.repository.account;

import com.stageplatform.model.Account;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

@Repository
public interface AccountRepository extends JpaRepository<Account, Long> {
    Optional<Account> findByLogin(String login);
    Optional<Account> findByEmail(String email);
    boolean existsByEmail(String email);
    boolean existsByLogin(String login);
    
    
    @Query("SELECT a FROM Account a JOIN a.role r WHERE r.name = :roleName")
    List<Account> findByRoleName(@Param("roleName") String roleName);
    
    @Query("SELECT o.creator FROM Offer o WHERE o.creator.id = :creatorId")
    List<Account> findByCreatorId(@Param("creatorId") Long creatorId);
    
    @Query("SELECT COUNT(o) FROM Offer o WHERE o.creator.id = :creatorId")
    int countOffersByCreatorId(@Param("creatorId") Long creatorId);
    
    @Query("SELECT COUNT(o) FROM Offer o WHERE o.creator.id = :creatorId AND o.etat = 'active'")
    int countActiveOffersByCreatorId(@Param("creatorId") Long creatorId);
}