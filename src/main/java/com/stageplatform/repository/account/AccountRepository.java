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
    boolean existsByLogin(String login);
    
    @Query("SELECT COUNT(a) > 0 FROM Account a JOIN a.user u WHERE u.emailAddress = :email")
    boolean existsByEmail(@Param("email") String email);
    
    List<Account> findByRoleName(String roleName);

    @Query("SELECT o.creator FROM Offer o WHERE o.creator.id = :creatorId")
    List<Account> findByCreatorId(@Param("creatorId") Long creatorId);
    
    @Query("SELECT COUNT(o) FROM Offer o WHERE o.creator.id = :creatorId")
    int countOffersByCreatorId(@Param("creatorId") Long creatorId);
    
    @Query("SELECT COUNT(o) FROM Offer o WHERE o.creator.id = :creatorId AND o.etat = 'active'")
    int countActiveOffersByCreatorId(@Param("creatorId") Long creatorId);

    // Compter les comptes par rôle
    @Query("SELECT COUNT(a) FROM Account a WHERE a.role.name = :roleName")
    long countByRoleName(@Param("roleName") String roleName);
    
    List<Account> findByActiveTrue();

}