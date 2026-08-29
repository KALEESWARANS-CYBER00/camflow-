package com.camflow.config;

import com.camflow.placement.model.Company;
import com.camflow.placement.model.Job;
import com.camflow.placement.model.JobApplication;
import com.camflow.placement.model.PlacementRecord;
import com.camflow.placement.repository.CompanyRepository;
import com.camflow.placement.repository.JobApplicationRepository;
import com.camflow.placement.repository.JobRepository;
import com.camflow.placement.repository.PlacementRecordRepository;
import com.camflow.profile.model.StudentProfile;
import com.camflow.profile.repository.StudentProfileRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.bson.Document;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class MigrationVerificationService {

    private final MongoTemplate mongoTemplate;
    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final JobApplicationRepository jobApplicationRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final PlacementRecordRepository placementRecordRepository;

    public DatabaseMigrationReport runVerification() {
        log.info(">>> RUNNING MONGODB ATLAS MIGRATION & INTEGRITY VERIFICATION <<<");
        Map<String, Long> collectionCounts = new HashMap<>();
        Map<String, Integer> collectionIndexes = new HashMap<>();
        List<String> indexDetails = new ArrayList<>();

        String dbName = mongoTemplate.getDb().getName();

        Set<String> collectionNames = mongoTemplate.getCollectionNames();
        for (String collName : collectionNames) {
            long count = mongoTemplate.getCollection(collName).countDocuments();
            int indexCount = mongoTemplate.getCollection(collName).listIndexes().into(new ArrayList<>()).size();
            collectionCounts.put(collName, count);
            collectionIndexes.put(collName, indexCount);
            indexDetails.add("Collection '" + collName + "': " + count + " documents, " + indexCount + " indexes.");
        }

        // Integrity Checks
        Set<String> companyIds = new HashSet<>(companyRepository.findAll().stream().map(Company::getId).toList());
        List<Job> allJobs = jobRepository.findAll();
        long orphanedJobs = allJobs.stream().filter(j -> j.getCompanyId() != null && !companyIds.contains(j.getCompanyId())).count();

        Set<String> studentIds = new HashSet<>();
        List<StudentProfile> profiles = studentProfileRepository.findAll();
        for (StudentProfile sp : profiles) {
            if (sp.getId() != null) studentIds.add(sp.getId());
            if (sp.getUserId() != null) studentIds.add(sp.getUserId());
        }

        List<JobApplication> allApps = jobApplicationRepository.findAll();
        long orphanedApps = allApps.stream().filter(a -> a.getStudentId() != null && !studentIds.contains(a.getStudentId())).count();

        List<PlacementRecord> allPlacements = placementRecordRepository.findAll();
        long orphanedPlacements = allPlacements.stream().filter(p -> p.getStudentId() != null && !studentIds.contains(p.getStudentId())).count();

        boolean status = orphanedJobs == 0 && orphanedApps == 0;

        log.info(">>> MIGRATION VERIFICATION COMPLETE. Active Collections: {}, Orphaned Jobs: {}, Orphaned Apps: {} <<<",
                collectionNames.size(), orphanedJobs, orphanedApps);

        return DatabaseMigrationReport.builder()
                .databaseName(dbName)
                .connectionStatus("ACTIVE_MONGODB_ATLAS")
                .collectionCounts(collectionCounts)
                .collectionIndexes(collectionIndexes)
                .orphanedJobsCount(orphanedJobs)
                .orphanedApplicationsCount(orphanedApps)
                .orphanedPlacementsCount(orphanedPlacements)
                .indexVerificationDetails(indexDetails)
                .migrationStatus(status)
                .build();
    }
}
