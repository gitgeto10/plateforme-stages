package com.stageplatform.repository.offer;

import com.stageplatform.model.Offer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface OfferRepository extends JpaRepository<Offer, Long> {
    // Remplacer 'status' par 'etat'
    List<Offer> findByEtat(String etat);  // ✅
    
    // Remplacer 'enterprise' par 'creator'
    @Query("SELECT o FROM Offer o WHERE o.creator.id = :creatorId")  // ✅
    List<Offer> findByCreatorId(@Param("creatorId") Long creatorId);
    
    // Mettre à jour avec 'etat' et 'creator'
    @Query("SELECT o FROM Offer o WHERE o.creator.id = :creatorId AND o.etat = :etat")  // ✅
    List<Offer> findByCreatorIdAndEtat(
        @Param("creatorId") Long creatorId, 
        @Param("etat") String etat
    );
    
    // Mettre à jour pour utiliser 'etat'
    @Modifying
    @Query("UPDATE Offer o SET o.etat = :etat WHERE o.id_off = :id")  // ✅ Notez le id_off
    int updateStatus(@Param("id") Long id, @Param("etat") String etat);
    
    // Mettre à jour pour utiliser 'creator'
    @Query("SELECT COUNT(o) FROM Offer o WHERE o.creator.id = :creatorId")  // ✅
    int countByCreatorId(@Param("creatorId") Long creatorId);
    
    @Query("SELECT COUNT(o) FROM Offer o WHERE o.creator.id = :creatorId AND o.etat = :etat")  // ✅
    int countByCreatorIdAndEtat(
        @Param("creatorId") Long creatorId, 
        @Param("etat") String etat
    );
    
    // Pour les statistiques
    @Query("SELECT COUNT(o) FROM Offer o WHERE o.etat = :etat")  // ✅
    int countByEtat(@Param("etat") String etat);

}