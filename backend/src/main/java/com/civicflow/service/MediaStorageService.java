
package com.civicflow.service;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Set;
import java.util.UUID;

@Service
public class MediaStorageService {

    private static final long MAX_IMAGE_SIZE = 10L * 1024 * 1024;
    private static final long MAX_VIDEO_SIZE = 50L * 1024 * 1024;

    private static final Set<String> IMAGE_TYPES = Set.of(
        "image/jpeg",
        "image/png",
        "image/webp"
    );

    private static final Set<String> VIDEO_TYPES = Set.of(
        "video/mp4",
        "video/webm"
    );

    @Value("${civicflow.upload.directory:uploads/complaints}")
    private String uploadDirectory;

    private Path storagePath;

    public record StoredMedia(String fileName, String contentType) {}

    @PostConstruct
    public void initialize() throws IOException {
        storagePath = Path.of(uploadDirectory)
            .toAbsolutePath()
            .normalize();

        Files.createDirectories(storagePath);
    }

    public StoredMedia store(MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Please select a file.");
        }

        String contentType = file.getContentType();

        if (contentType == null) {
            throw new IllegalArgumentException("Unknown file type.");
        }

        contentType = contentType.toLowerCase();

        boolean isImage = IMAGE_TYPES.contains(contentType);
        boolean isVideo = VIDEO_TYPES.contains(contentType);

        if (!isImage && !isVideo) {
            throw new IllegalArgumentException(
                "Only JPG, PNG, WEBP, MP4 and WEBM files are allowed."
            );
        }

        long maxSize = isImage ? MAX_IMAGE_SIZE : MAX_VIDEO_SIZE;

        if (file.getSize() > maxSize) {
            throw new IllegalArgumentException(
                "File size exceeds the allowed limit."
            );
        }

        String extension = switch (contentType) {
            case "image/jpeg" -> ".jpg";
            case "image/png" -> ".png";
            case "image/webp" -> ".webp";
            case "video/mp4" -> ".mp4";
            case "video/webm" -> ".webm";
            default -> throw new IllegalArgumentException("Unsupported file.");
        };

        String fileName = UUID.randomUUID() + extension;

        Path destination = storagePath.resolve(fileName).normalize();

        if (!destination.startsWith(storagePath)) {
            throw new IOException("Invalid file path.");
        }

        Files.copy(
            file.getInputStream(),
            destination,
            StandardCopyOption.REPLACE_EXISTING
        );

        return new StoredMedia(fileName, contentType);
    }

    public Path getFilePath(String fileName) {

        Path filePath = storagePath.resolve(fileName).normalize();

        if (!filePath.startsWith(storagePath)) {
            throw new IllegalArgumentException("Invalid file path.");
        }

        return filePath;
    }
}
