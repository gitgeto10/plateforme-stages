package com.stageplatform.repository;

import com.stageplatform.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    @Query("select count(a) from Application a where a.offer.id_off = :offerId")
    long countByOfferId(@Param("offerId") Long offerId);
}
