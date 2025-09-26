package com.example.Imperative.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "uploaded_pdf")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UploadedPdf {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String filename;

    private String path;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFilename() {
        return filename;
    }

    public void setFilename(String filename) {
        this.filename = filename;
    }

    public String getPath() {
        return path;
    }

    public void setPath(String path) {
        this.path = path;
    }
}
