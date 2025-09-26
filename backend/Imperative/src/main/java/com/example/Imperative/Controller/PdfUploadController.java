package com.example.Imperative.Controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;

@RestController
@RequestMapping("/api/pdf")
@CrossOrigin(origins = "http://localhost:3000") // allow React frontend
public class PdfUploadController {

    private static final String UPLOAD_DIR = "C:/pdf-uploads/";

    @PostMapping("/upload")
    public String uploadPdf(@RequestParam("pdf") MultipartFile file) {
        try {
            // Create folder if not exist
            File uploadDir = new File(UPLOAD_DIR);
            if (!uploadDir.exists()) uploadDir.mkdirs();

            // Target file path
            File targetFile = new File(UPLOAD_DIR + file.getOriginalFilename());

            // Save PDF
            file.transferTo(targetFile);

            // Return path for frontend (optional)
            return "PDF uploaded successfully: " + targetFile.getAbsolutePath();
        } catch (IOException e) {
            e.printStackTrace();
            return "Upload failed: " + e.getMessage();
        }
    }
}
