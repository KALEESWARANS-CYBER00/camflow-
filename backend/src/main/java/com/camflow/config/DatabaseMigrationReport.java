package com.camflow.config;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DatabaseMigrationReport {
    private String databaseName;
    private String connectionStatus;
    private Map<String, Long> collectionCounts;
    private Map<String, Integer> collectionIndexes;
    private long orphanedJobsCount;
    private long orphanedApplicationsCount;
    private long orphanedPlacementsCount;
    private List<String> indexVerificationDetails;
    private boolean migrationStatus;
}
