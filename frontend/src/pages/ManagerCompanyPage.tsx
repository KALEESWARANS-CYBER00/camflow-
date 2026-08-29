import React, { useEffect, useState } from 'react';
import { companyApi } from '../services/api';
import { Company, CompanyImportRow, CompanyImportResult } from '../types';
import {
  Building,
  Plus,
  Upload,
  Download,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileSpreadsheet,
  Search,
  ExternalLink,
  MapPin,
  Mail,
  Phone,
} from 'lucide-react';

export const ManagerCompanyPage: React.FC = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Manual Create Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCompany, setNewCompany] = useState<Partial<Company>>({
    companyName: '',
    industry: 'Technology',
    website: '',
    contactEmail: '',
    contactPhone: '',
    location: 'Remote / Pan India',
    status: 'COLD',
  });

  // CSV Import Modal State
  const [showImportModal, setShowImportModal] = useState(false);
  const [importRows, setImportRows] = useState<CompanyImportRow[]>([]);
  const [importResult, setImportResult] = useState<CompanyImportResult | null>(null);
  const [importing, setImporting] = useState(false);

  const fetchCompanies = async () => {
    try {
      const res = await companyApi.getCompanies();
      if (res.success && res.data) {
        setCompanies(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch companies', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleCreateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.companyName) return;
    try {
      const res = await companyApi.createCompany(newCompany);
      if (res.success) {
        setShowCreateModal(false);
        setNewCompany({
          companyName: '',
          industry: 'Technology',
          website: '',
          contactEmail: '',
          contactPhone: '',
          location: 'Remote / Pan India',
          status: 'COLD',
        });
        fetchCompanies();
      }
    } catch (err) {
      console.error('Failed to create company', err);
    }
  };

  const handleDownloadTemplate = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,Company Name,Industry,Website,Contact Email,Contact Phone,Location,Status\n' +
      'Zeta Suite,FinTech,https://zeta.tech,hr@zeta.tech,+91 9876543210,Bengaluru,WARM\n' +
      'Infosys Limited,IT Services,https://infosys.com,careers@infosys.com,+91 8028520261,Chennai,COLD\n' +
      'TCS Digital,Technology,https://tcs.com,campus@tcs.com,+91 4466162000,Coimbatore,HARD\n';
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'company_import_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').filter((l) => l.trim().length > 0);
      if (lines.length <= 1) return;

      const rows: CompanyImportRow[] = [];
      for (let i = 1; i < lines.length; i++) {
        const parts = lines[i].split(',').map((p) => p.trim());
        if (parts[0]) {
          rows.push({
            companyName: parts[0] || '',
            industry: parts[1] || 'Technology',
            website: parts[2] || '',
            contactEmail: parts[3] || '',
            contactPhone: parts[4] || '',
            location: parts[5] || 'Remote / Pan India',
            status: parts[6] || 'COLD',
          });
        }
      }
      setImportRows(rows);
    };
    reader.readAsText(file);
  };

  const handleCommitImport = async () => {
    if (importRows.length === 0) return;
    setImporting(true);
    try {
      const res = await companyApi.importCompanies(importRows);
      if (res.success && res.data) {
        setImportResult(res.data);
        fetchCompanies();
      }
    } catch (err) {
      console.error('Import failed', err);
    } finally {
      setImporting(false);
    }
  };

  const filteredCompanies = companies.filter(
    (c) =>
      c.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.industry?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      {/* Top Banner */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <Building size={20} color="var(--camflow-autumn)" />
            <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>
              Company Directory & Pipeline
            </h1>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
            Corporate recruitment partners and placement target pipeline
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => setShowImportModal(true)} className="btn btn-secondary btn-sm" style={{ gap: '0.4rem' }}>
            <Upload size={14} /> Import CSV Batch
          </button>
          <button onClick={() => setShowCreateModal(true)} className="btn btn-primary btn-sm" style={{ gap: '0.4rem' }}>
            <Plus size={14} /> Add Company
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="card" style={{ marginBottom: '1.25rem', padding: '0.85rem 1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search by company name, industry, location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: '0.9rem', color: 'var(--camflow-ink)' }}
          />
        </div>
      </div>

      {/* Companies Grid */}
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        {filteredCompanies.length === 0 ? (
          <div className="card" style={{ gridColumn: 'span 3', padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Building size={36} color="var(--text-muted)" style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
            <div>No companies found matching criteria.</div>
          </div>
        ) : (
          filteredCompanies.map((c) => (
            <div key={c.id} className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>{c.companyName}</h3>
                  <span className={`role-badge ${c.status.toLowerCase()}`}>
                    {c.status}
                  </span>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--camflow-autumn)', fontWeight: 700, marginBottom: '0.75rem' }}>
                  {c.industry || 'Technology'}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {c.location && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <MapPin size={13} color="var(--text-muted)" /> {c.location}
                    </div>
                  )}
                  {c.contactEmail && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Mail size={13} color="var(--text-muted)" /> {c.contactEmail}
                    </div>
                  )}
                  {c.contactPhone && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Phone size={13} color="var(--text-muted)" /> {c.contactPhone}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Created by {c.createdByName || 'Admin'}</span>
                {c.website && (
                  <a href={c.website.startsWith('http') ? c.website : `https://${c.website}`} target="_blank" rel="noreferrer" style={{ fontSize: '0.775rem', color: 'var(--camflow-ochre)', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                    Website <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Manual Create Modal */}
      {showCreateModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(3, 7, 30, 0.65)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '540px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-color)' }}>
            <div style={{ padding: '1.25rem 1.5rem', background: '#03071E', color: '#ffffff', borderTopLeftRadius: 'var(--radius-lg)', borderTopRightRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>Add Corporate Partner</h3>
              <button onClick={() => setShowCreateModal(false)} style={{ background: 'transparent', border: 'none', color: '#ffffff', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
            </div>

            <form onSubmit={handleCreateCompany} style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label className="form-label">Company Name *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="e.g. Zeta Suite Inc."
                    value={newCompany.companyName}
                    onChange={(e) => setNewCompany({ ...newCompany, companyName: e.target.value })}
                  />
                </div>

                <div className="grid-2">
                  <div>
                    <label className="form-label">Industry</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. FinTech / Software"
                      value={newCompany.industry}
                      onChange={(e) => setNewCompany({ ...newCompany, industry: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="form-label">Pipeline Status</label>
                    <select
                      className="form-select"
                      value={newCompany.status}
                      onChange={(e) => setNewCompany({ ...newCompany, status: e.target.value as any })}
                    >
                      <option value="COLD">COLD (Initial Outreach)</option>
                      <option value="WARM">WARM (Discussion)</option>
                      <option value="HARD">HARD (Confirmed Drive)</option>
                      <option value="DRIVE_COMPLETED">DRIVE COMPLETED</option>
                    </select>
                  </div>
                </div>

                <div className="grid-2">
                  <div>
                    <label className="form-label">Contact Email</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="hr@company.com"
                      value={newCompany.contactEmail}
                      onChange={(e) => setNewCompany({ ...newCompany, contactEmail: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="form-label">Contact Phone</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="+91 9876543210"
                      value={newCompany.contactPhone}
                      onChange={(e) => setNewCompany({ ...newCompany, contactPhone: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Website</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="https://company.com"
                    value={newCompany.website}
                    onChange={(e) => setNewCompany({ ...newCompany, website: e.target.value })}
                  />
                </div>

                <div>
                  <label className="form-label">Office / Campus Location</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Bengaluru / Pan India"
                    value={newCompany.location}
                    onChange={(e) => setNewCompany({ ...newCompany, location: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <button type="button" onClick={() => setShowCreateModal(false)} className="btn btn-secondary btn-sm">Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">Save Company</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CSV Import Modal */}
      {showImportModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(3, 7, 30, 0.65)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div style={{ background: '#ffffff', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '750px', maxHeight: '85vh', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-color)' }}>
            <div style={{ padding: '1.25rem 1.5rem', background: '#03071E', color: '#ffffff', borderTopLeftRadius: 'var(--radius-lg)', borderTopRightRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileSpreadsheet size={20} color="var(--camflow-orange)" />
                <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800 }}>Company CSV Batch Import Wizard</h3>
              </div>
              <button onClick={() => { setShowImportModal(false); setImportRows([]); setImportResult(null); }} style={{ background: 'transparent', border: 'none', color: '#ffffff', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
            </div>

            <div style={{ padding: '1.5rem', overflowY: 'auto', flex: 1 }}>
              {/* Step 1: Template & Upload */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f6f8fa', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: '1.25rem' }}>
                <div>
                  <strong style={{ fontSize: '0.9rem', color: 'var(--camflow-ink)' }}>1. Download CSV Template</strong>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)' }}>Pre-formatted structure with required column headers</div>
                </div>
                <button onClick={handleDownloadTemplate} className="btn btn-secondary btn-sm" style={{ gap: '0.3rem' }}>
                  <Download size={14} /> Download Template
                </button>
              </div>

              <div style={{ border: '2px dashed var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem', textAlign: 'center', background: '#fafafa', marginBottom: '1.25rem' }}>
                <Upload size={28} color="var(--camflow-autumn)" style={{ marginBottom: '0.5rem' }} />
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--camflow-ink)' }}>Upload Company CSV File</div>
                <input type="file" accept=".csv" onChange={handleFileUpload} style={{ marginTop: '0.75rem', fontSize: '0.85rem' }} />
              </div>

              {/* Step 2: Live Preview */}
              {importRows.length > 0 && !importResult && (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <strong style={{ fontSize: '0.95rem', color: 'var(--camflow-ink)' }}>Batch Validation Preview ({importRows.length} Rows Detected)</strong>
                    <button onClick={handleCommitImport} disabled={importing} className="btn btn-primary btn-sm" style={{ gap: '0.3rem' }}>
                      {importing ? 'Importing...' : 'Commit Batch Import'}
                    </button>
                  </div>

                  <div className="table-container" style={{ maxHeight: '240px' }}>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Company Name</th>
                          <th>Industry</th>
                          <th>Website</th>
                          <th>Email</th>
                          <th>Location</th>
                        </tr>
                      </thead>
                      <tbody>
                        {importRows.map((r, i) => (
                          <tr key={i}>
                            <td><strong>{r.companyName}</strong></td>
                            <td>{r.industry}</td>
                            <td>{r.website}</td>
                            <td>{r.contactEmail}</td>
                            <td>{r.location}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Step 3: Result Summary */}
              {importResult && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ background: 'rgba(5, 150, 105, 0.08)', border: '1px solid #059669', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#059669', fontWeight: 800 }}>
                      <CheckCircle2 size={18} /> Batch Import Processed Successfully
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--camflow-ink)', marginTop: '0.5rem' }}>
                      Successfully saved <strong>{importResult.validRows}</strong> companies to organization database.
                    </div>
                  </div>

                  <div className="grid-4">
                    <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Total</span>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{importResult.totalRows}</div>
                    </div>
                    <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.7rem', color: '#059669', textTransform: 'uppercase', fontWeight: 700 }}>Valid</span>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#059669' }}>{importResult.validRows}</div>
                    </div>
                    <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--camflow-autumn)', textTransform: 'uppercase', fontWeight: 700 }}>Duplicates</span>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--camflow-autumn)' }}>{importResult.duplicateRows}</div>
                    </div>
                    <div style={{ background: '#f9fafb', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                      <span style={{ fontSize: '0.7rem', color: '#dc2626', textTransform: 'uppercase', fontWeight: 700 }}>Invalid</span>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#dc2626' }}>{importResult.invalidRows}</div>
                    </div>
                  </div>

                  {importResult.errors.length > 0 && (
                    <div style={{ background: '#fff5f5', border: '1px solid #fecaca', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
                      <strong style={{ fontSize: '0.8rem', color: '#991b1b' }}>Validation Warnings / Errors:</strong>
                      <ul style={{ margin: '0.4rem 0 0 1rem', padding: 0, fontSize: '0.8rem', color: '#991b1b' }}>
                        {importResult.errors.map((e, idx) => (
                          <li key={idx}>{e}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div style={{ padding: '1rem 1.5rem', background: '#f9fafb', borderTop: '1px solid var(--border-color)', borderBottomLeftRadius: 'var(--radius-lg)', borderBottomRightRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={() => { setShowImportModal(false); setImportRows([]); setImportResult(null); }} className="btn btn-secondary btn-sm">
                Close Wizard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
