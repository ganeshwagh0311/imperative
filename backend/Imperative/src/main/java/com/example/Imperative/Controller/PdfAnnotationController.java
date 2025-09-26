package com.example.Imperative.Controller;

import com.example.Imperative.DTO.PdfAnnotationMappingRequest;
import com.example.Imperative.Service.PdfAnnotationMappingService;
import com.example.Imperative.entity.PdfAnnotationMapping;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class PdfAnnotationController {

    private final PdfAnnotationMappingService service;

    public PdfAnnotationController(PdfAnnotationMappingService service) {
        this.service = service;
    }

    // Save mappings (bulk)
    @PostMapping("/pdf-annotation-mappings/bulk")
    public List<PdfAnnotationMapping> saveMappings(@RequestBody List<PdfAnnotationMappingRequest> requests) {
        return service.saveMappings(requests);
    }

    // Fetch mappings by processId and formId
    @GetMapping("/app_admin/pdf-mappings")
    public List<PdfAnnotationMapping> fetchMappings(@RequestParam Long process_id,
                                                    @RequestParam Long form_id) {
        return service.getMappings(process_id, form_id);
    }
}
