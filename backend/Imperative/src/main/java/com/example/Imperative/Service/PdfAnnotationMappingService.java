package com.example.Imperative.Service;

import com.example.Imperative.DTO.PdfAnnotationMappingRequest;
import com.example.Imperative.Repository.PdfAnnotationMappingRepository;
import com.example.Imperative.entity.PdfAnnotationMapping;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PdfAnnotationMappingService {

    private final PdfAnnotationMappingRepository repo;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public PdfAnnotationMappingService(PdfAnnotationMappingRepository repo) {
        this.repo = repo;
    }

    public List<PdfAnnotationMapping> saveMappings(List<PdfAnnotationMappingRequest> requests) {
        List<PdfAnnotationMapping> mappings = requests.stream().map(req -> {
            String metadataJson = "{}";
            try {
                if (req.getMetadata() != null) {
                    metadataJson = objectMapper.writeValueAsString(req.getMetadata());
                }
            } catch (JsonProcessingException e) {
                System.err.println("Failed to convert metadata to JSON for field: " + req.getField_name());
                e.printStackTrace();
            }

            return PdfAnnotationMapping.builder()
                    .processId(req.getProcess())
                    .formId(req.getForm_id())
                    .fieldId(req.getField_id())
                    .fieldName(req.getField_name())
                    .fieldHeader(req.getField_header())
                    .fieldType(req.getField_type())
                    .page(req.getPage())
                    .scale(req.getScale())
                    .bbox(req.getBbox())
                    .metadata(metadataJson)
                    .build();
        }).collect(Collectors.toList());

        return repo.saveAll(mappings);
    }
    public List<PdfAnnotationMapping> getMappings(Long processId, Long formId) {
        return repo.findByProcessIdAndFormId(processId, formId);
    }

}
