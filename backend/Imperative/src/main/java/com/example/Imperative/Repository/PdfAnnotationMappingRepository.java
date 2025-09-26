package com.example.Imperative.Repository;

import com.example.Imperative.entity.PdfAnnotationMapping;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PdfAnnotationMappingRepository extends JpaRepository<PdfAnnotationMapping, Long> {

    List<PdfAnnotationMapping> findByProcessIdAndFormId(Long processId, Long formId);

}
