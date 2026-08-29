package com.camflow.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.bson.Document;
import org.springframework.boot.CommandLineRunner;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class MongoHealthCheckRunner implements CommandLineRunner {

    private final MongoTemplate mongoTemplate;

    @Override
    public void run(String... args) {
        log.info("==================================================");
        log.info(">>> TESTING MONGODB ATLAS / DATABASE CONNECTION <<<");
        try {
            Document pingResult = mongoTemplate.getDb().runCommand(new Document("ping", 1));
            String dbName = mongoTemplate.getDb().getName();
            int collectionCount = mongoTemplate.getCollectionNames().size();

            log.info(">>> MONGODB CONNECTION SUCCESSFUL! <<<");
            log.info("Active Database: {}", dbName);
            log.info("Ping Result: {}", pingResult.toJson());
            log.info("Total Persistent Collections Found: {}", collectionCount);
            log.info("==================================================");
        } catch (Exception ex) {
            log.error("==================================================");
            log.error("!!! MONGODB ATLAS DATABASE CONNECTION FAILED !!!");
            log.error("Error Details: {}", ex.getMessage());
            log.error("Please verify MONGODB_URI and MONGODB_DATABASE environment variables.");
            log.error("==================================================");
        }
    }
}
