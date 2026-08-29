import React, { useState } from 'react';
import { orgAdminApi } from '../services/api';
import { StudentImportRow, StudentImportPreview } from '../types';
import { FileSpreadsheet, Upload, CheckCircle, AlertCircle, RefreshCw, Download, HelpCircle } from 'lucide-react';

export const StudentImportPage: React.FC = () => {
  const [csvText, setCsvText] = useState('');
  const [preview, setPreview] = useState<StudentImportPreview | null>(null);
  const [loading, setLoading] = useState(false);
  const [importSuccess, setImportSuccess] = useState<number | null>(null);

  const sampleCsvHeader = `Roll Number,Name,Email,Department,Graduation Year`;
  const sampleCsvBody = `22CSE010,Aravind Swamy,aravind.22cse@rathinam.in,Department of Computer Science & Engineering,2026
22CSE011,Divya Bharathi,divya.22cse@rathinam.in,Department of Computer Science & Engineering,2026
22ECE005,Pradeep Kumar,pradeep.22ece@rathinam.in,Department of Electronics & Communication,2026`;

  const handleDownloadTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8," + encodeURIComponent(`${sampleCsvHeader}\n${sampleCsvBody}`);
    const link = document.createElement("a");
    link.setAttribute("href", csvContent);
    link.setAttribute("download", "RGU_Student_Import_Template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const parseCsv = (text: string): StudentImportRow[] => {
    const lines = text.trim().split('\n');
    if (lines.length <= 1) return [];

    const rows: StudentImportRow[] = [];
    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split(',').map((p) => p.trim().replace(/^"|"$/g, ''));
      if (parts.length >= 3) {
        rows.push({
          rollNumber: parts[0] || '',
          name: parts[1] || '',
          email: parts[2] || '',
          department: parts[3] || 'Department of Computer Science & Engineering',
          graduationYear: parts[4] ? parseInt(parts[4]) : 2026,
        });
      }
    }
    return rows;
  };

  const handlePreview = async () => {
    setImportSuccess(null);
    const parsed = parseCsv(csvText);
    if (parsed.length === 0) {
      alert('Please enter valid CSV data with header row (Roll Number, Name, Email, Department, Graduation Year)');
      return;
    }
    setLoading(true);
    const res = await orgAdminApi.previewStudentImport(parsed);
    if (res.success && res.data) {
      setPreview(res.data);
    }
    setLoading(false);
  };

  const handleCommit = async () => {
    if (!preview || preview.validStudents.length === 0) return;
    setLoading(true);
    const res = await orgAdminApi.commitStudentImport(preview.validStudents);
    if (res.success && res.data !== undefined) {
      setImportSuccess(res.data);
      setPreview(null);
      setCsvText('');
    }
    setLoading(false);
  };

  return (
    <div className="page-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--camflow-ink)' }}>
            Student Excel / CSV Bulk Import
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Batch import registered student candidates into your organization's placement database
          </p>
        </div>

        <button className="btn btn-secondary" onClick={handleDownloadTemplate}>
          <Download size={16} /> Download CSV Template
        </button>
      </div>

      {importSuccess !== null && (
        <div className="alert alert-success" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <CheckCircle size={18} />
          Successfully imported {importSuccess} student records into MongoDB database!
        </div>
      )}

      {/* Step-by-step Guide Panel */}
      <div className="card" style={{ marginBottom: '1.5rem', background: '#fafafa' }}>
        <h3 className="card-title" style={{ fontSize: '1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <HelpCircle size={18} color="var(--camflow-ochre)" /> How to Import Students (Step-by-Step Guide)
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
          <div style={{ borderLeft: '3px solid var(--camflow-orange)', paddingLeft: '0.75rem' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--camflow-ochre)' }}>01</span>
            <p style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--camflow-ink)' }}>Download Template</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Click "Download CSV Template" above</p>
          </div>
          <div style={{ borderLeft: '3px solid var(--camflow-orange)', paddingLeft: '0.75rem' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--camflow-ochre)' }}>02</span>
            <p style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--camflow-ink)' }}>Enter Student Details</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Fill 1 student per row, keeping headers intact</p>
          </div>
          <div style={{ borderLeft: '3px solid var(--camflow-orange)', paddingLeft: '0.75rem' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--camflow-ochre)' }}>03</span>
            <p style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--camflow-ink)' }}>Validate Data</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Paste or upload CSV text and click Validate</p>
          </div>
          <div style={{ borderLeft: '3px solid var(--camflow-orange)', paddingLeft: '0.75rem' }}>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--camflow-ochre)' }}>04</span>
            <p style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--camflow-ink)' }}>Confirm & Import</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Review warnings and commit batch import</p>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        <div className="card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem' }}>
              <FileSpreadsheet size={18} /> CSV Data Input
            </h3>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setCsvText(`${sampleCsvHeader}\n${sampleCsvBody}`)}
            >
              Load Sample Data
            </button>
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            Format: Roll Number, Name, Email, Department, Graduation Year
          </p>

          <textarea
            rows={10}
            className="form-textarea"
            placeholder="Paste CSV contents here..."
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            style={{ fontFamily: 'monospace', fontSize: '0.825rem' }}
          />

          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-primary" onClick={handlePreview} disabled={loading || !csvText.trim()}>
              {loading ? <RefreshCw size={16} className="animate-spin" /> : <Upload size={16} />}
              Validate & Preview Import
            </button>
          </div>
        </div>

        {/* Validation & Preview Summary */}
        <div className="card">
          <h3 className="card-title" style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>
            Validation Summary
          </h3>

          {!preview ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              Paste your CSV spreadsheet data on the left and click "Validate & Preview Import" to check duplicate roll numbers, invalid emails, and column headers.
            </p>
          ) : (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>TOTAL</span>
                  <p style={{ fontSize: '1.25rem', fontWeight: 800 }}>{preview.totalRows}</p>
                </div>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.7rem', color: '#059669' }}>VALID</span>
                  <p style={{ fontSize: '1.25rem', fontWeight: 800, color: '#059669' }}>{preview.validRows}</p>
                </div>
                <div style={{ background: 'rgba(244, 140, 6, 0.1)', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--camflow-ochre)' }}>DUPLICATES</span>
                  <p style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--camflow-ochre)' }}>{preview.duplicateRows}</p>
                </div>
                <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <span style={{ fontSize: '0.7rem', color: '#dc2626' }}>INVALID</span>
                  <p style={{ fontSize: '1.25rem', fontWeight: 800, color: '#dc2626' }}>{preview.invalidRows}</p>
                </div>
              </div>

              {preview.errors.length > 0 && (
                <div style={{ marginBottom: '1.25rem', maxHeight: '140px', overflowY: 'auto', background: '#fff5f5', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #fecaca' }}>
                  <strong style={{ fontSize: '0.8rem', color: '#dc2626', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <AlertCircle size={14} /> Validation Warnings / Exclusions:
                  </strong>
                  <ul style={{ paddingLeft: '1.25rem', fontSize: '0.775rem', color: '#b91c1c', marginTop: '0.25rem' }}>
                    {preview.errors.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                className="btn btn-primary btn-block"
                onClick={handleCommit}
                disabled={loading || preview.validStudents.length === 0}
              >
                Confirm & Batch Import {preview.validStudents.length} Verified Students
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
