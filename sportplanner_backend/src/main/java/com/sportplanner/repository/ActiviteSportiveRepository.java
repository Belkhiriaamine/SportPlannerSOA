package com.sportplanner.repository;

import com.sportplanner.model.ActiviteSportive;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ActiviteSportiveRepository extends JpaRepository<ActiviteSportive, Long> {
}
