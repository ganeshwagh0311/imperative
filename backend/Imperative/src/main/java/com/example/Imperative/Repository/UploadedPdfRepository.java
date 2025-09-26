package com.example.Imperative.Repository;

import com.example.Imperative.entity.UploadedPdf;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UploadedPdfRepository extends JpaRepository<UploadedPdf, Long> {}
