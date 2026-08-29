package com.camflow.common.controller;

import com.camflow.common.dto.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.bson.Document;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/health")
@RequiredArgsConstructor
public class HealthCheckController {

    private final MongoTemplate mongoTemplate;

    @GetMapping("/mongo")
    public ResponseEntity<ApiResponse<Map<String, Object>>> checkMongoHealth() {
        Map<String, Object> details = new HashMap<>();
        try {
            Document ping = mongoTemplate.getDb().runCommand(new Document("ping", 1));
            details.put("status", "UP");
            details.put("database", mongoTemplate.getDb().getName());
            details.put("ping", ping.getDouble("ok") == 1.0 ? "OK" : "UNKNOWN");
            details.put("collectionsCount", mongoTemplate.getCollectionNames().size());
            return ResponseEntity.ok(ApiResponse.success("MongoDB connection active", details));
        } catch (Exception e) {
            details.put("status", "DOWN");
            details.put("error", e.getMessage());
            return ResponseEntity.status(500).body(ApiResponse.error("DATABASE_UNAVAILABLE", "MongoDB database connection failed: " + e.getMessage()));
        }
    }
}
