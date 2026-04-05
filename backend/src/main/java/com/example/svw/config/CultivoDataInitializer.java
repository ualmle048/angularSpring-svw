package com.example.svw.config;

import com.example.svw.entity.Cultivo;
import com.example.svw.entity.Estacion;
import com.example.svw.repository.CultivoRepository;
import com.example.svw.repository.EstacionRepository;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.json.JsonParser;
import org.springframework.boot.json.JsonParserFactory;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StreamUtils;

@Component
public class CultivoDataInitializer implements ApplicationRunner {

    private final CultivoRepository cultivoRepository;
    private final EstacionRepository estacionRepository;
    private final JsonParser jsonParser;

    public CultivoDataInitializer(
            CultivoRepository cultivoRepository,
            EstacionRepository estacionRepository
    ) {
        this.cultivoRepository = cultivoRepository;
        this.estacionRepository = estacionRepository;
        this.jsonParser = JsonParserFactory.getJsonParser();
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) throws Exception {
        if (cultivoRepository.count() > 0) {
            return;
        }

        List<Map<String, Object>> cultivosJson = readCultivosJson();
        Map<String, Estacion> cacheEstaciones = new HashMap<>();

        for (Map<String, Object> item : cultivosJson) {
            String nombreEstacion = safe(item.get("estacion"));
            if (nombreEstacion.isBlank()) {
                nombreEstacion = "sin_estacion";
            }

            Estacion estacion = cacheEstaciones.computeIfAbsent(nombreEstacion, key ->
                    estacionRepository.findByNombreIgnoreCase(key)
                            .orElseGet(() -> estacionRepository.save(new Estacion(key)))
            );

            Cultivo cultivo = new Cultivo(
                    estacion,
                    safe(item.get("nombre")),
                    safe(item.get("semilla")),
                    safe(item.get("tiempo_crecimiento")),
                    safe(item.get("precio_venta"))
            );
            cultivoRepository.save(cultivo);
        }
    }

    @SuppressWarnings("unchecked")
    private List<Map<String, Object>> readCultivosJson() throws Exception {
        Path rootJsonPath = Path.of("cultivos.json");
        if (Files.exists(rootJsonPath)) {
            String content = Files.readString(rootJsonPath);
            return (List<Map<String, Object>>) (List<?>) jsonParser.parseList(content);
        }

        ClassPathResource classPathJson = new ClassPathResource("cultivos.json");
        try (InputStream inputStream = classPathJson.getInputStream()) {
            String content = StreamUtils.copyToString(inputStream, StandardCharsets.UTF_8);
            return (List<Map<String, Object>>) (List<?>) jsonParser.parseList(content);
        }
    }

    private String safe(Object value) {
        return value == null ? "" : value.toString().trim();
    }
}
