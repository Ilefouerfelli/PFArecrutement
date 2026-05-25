package com.recrutement.candidate.repository;

import com.recrutement.candidate.model.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CandidateRepository extends JpaRepository<Candidate, Long> {
    Optional<Candidate> findByEmail(String email);
    Optional<Candidate> findByUsername(String username);

    @Query("""
            SELECT c FROM Candidate c WHERE
            (:title IS NULL OR LOWER(c.title) LIKE LOWER(CONCAT('%', :title, '%'))) AND
            (:skills IS NULL OR LOWER(c.skills) LIKE LOWER(CONCAT('%', :skills, '%'))) AND
            (:search IS NULL OR LOWER(CONCAT(c.firstName, ' ', c.lastName, ' ', c.email)) LIKE LOWER(CONCAT('%', :search, '%')))
            """)
    List<Candidate> search(
            @Param("title") String title,
            @Param("skills") String skills,
            @Param("search") String search
    );
}
