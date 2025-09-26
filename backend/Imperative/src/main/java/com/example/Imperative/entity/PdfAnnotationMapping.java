package com.example.Imperative.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;
import java.util.Map;

@Entity
@Table(name = "pdf_annotation_mapping")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PdfAnnotationMapping {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "process_id")
    private Long processId;

    @Column(name = "form_id")
    private Long formId;

    @Column(name = "field_id")
    private Long fieldId;

    @Column(name = "field_name")
    private String fieldName;

    @Column(name = "field_header")
    private String fieldHeader;

    @Column(name = "field_type")
    private String fieldType;

    private int page;
    private double scale;

    @Column(columnDefinition = "text")
    private String metadata; // JSON string

    @ElementCollection
    @CollectionTable(
            name = "pdf_annotation_mapping_bbox",
            joinColumns = @JoinColumn(name = "pdf_annotation_mapping_id")
    )
    @MapKeyColumn(name = "bbox_key")
    @Column(name = "bbox_value")
    private List<Double> bbox;      // <-- change from Map to List
}
