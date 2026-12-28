package com.civicflow.service;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;
import java.util.concurrent.TimeUnit;

@Service
public class TranslationService {

    private final JsonMapper objectMapper;

    public TranslationService(JsonMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public Map<String, String> translate(
            String language,
            String title,
            String description) throws Exception {

        Path root = findProjectRoot();

        Path python = root.resolve("translation/venv/Scripts/python.exe");
        Path script = root.resolve("translation/translate.py");

        if (!Files.exists(python) || !Files.exists(script)) {
            throw new IOException("Translation Python environment or script not found");
        }

        Path input = Files.createTempFile("civicflow-translation-", ".json");

        try {
            Map<String, String> request = Map.of(
                    "language", language,
                    "title", title == null ? "" : title,
                    "description", description == null ? "" : description
            );

            Files.writeString(
                    input,
                    objectMapper.writeValueAsString(request),
                    StandardCharsets.UTF_8
            );

            Process process = new ProcessBuilder(
                    python.toString(),
                    script.toString(),
                    input.toString()
            )
                    .directory(root.toFile())
                    .redirectError(ProcessBuilder.Redirect.INHERIT)
                    .start();

            boolean completed = process.waitFor(120, TimeUnit.SECONDS);

            if (!completed) {
                process.destroyForcibly();
                throw new IOException("Translation timed out");
            }

            String output = new String(
                    process.getInputStream().readAllBytes(),
                    StandardCharsets.UTF_8
            );

            if (process.exitValue() != 0) {
                throw new IOException("Python translation failed");
            }

            JsonNode result = objectMapper.readTree(output);

            return Map.of(
                    "translatedTitle", result.path("translatedTitle").asText(""),
                    "translatedDescription", result.path("translatedDescription").asText("")
            );

        } finally {
            Files.deleteIfExists(input);
        }
    }

    private Path findProjectRoot() throws IOException {
        Path current = Path.of("").toAbsolutePath();

        while (current != null) {
            if (Files.exists(current.resolve("translation/translate.py"))
                    && Files.exists(current.resolve("translation/models/indic-en-dist/config.json"))) {
                return current;
            }
            current = current.getParent();
        }

        throw new IOException("CivicFlow project root could not be located");
    }
}
