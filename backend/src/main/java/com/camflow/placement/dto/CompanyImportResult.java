package com.camflow.placement.dto;

import com.camflow.placement.model.Company;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CompanyImportResult {
    private int totalRows;
    private int validRows;
    private int duplicateRows;
    private int invalidRows;
    private List<String> errors;
    private List<Company> importedCompanies;

    public int getCreated() { return validRows; }
    public int getUpdated() { return 0; }
    public int getDuplicates() { return duplicateRows; }
    public int getFailed() { return invalidRows; }
}
