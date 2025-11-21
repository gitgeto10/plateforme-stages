package com.stageplatform.repository;

import com.stageplatform.model.Offer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface OfferRepository extends JpaRepository<Offer, Long> {

    @Query("select count(o) from Offer o where o.creator.id_acc = :creatorId")
    long countByCreatorId(@Param("creatorId") Long creatorId);
}
