import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiLogOut, FiCheckCircle, FiXCircle, FiFileText, FiAward, FiChevronDown, FiChevronRight, FiSearch } from 'react-icons/fi';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Container from '../components/Container';
import Section from '../components/Section';
import Button from '../components/Button';
import { applicationAPI, certificateAPI } from '../lib/api';
import { authAPI } from '../lib/auth';
import { getAdminApplicationStatusClass, formatStatusLabel } from '../lib/statusMeta';

/**
 * Admin Dashboard
 * Manage all applications and certificates
 */
const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('applications');
  const [applications, setApplications] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);
  const [applicationSearch, setApplicationSearch] = useState('');
  const [certificateSearch, setCertificateSearch] = useState('');
  const [applicationSort, setApplicationSort] = useState('newest');

  useEffect(() => {
    const loadData = async () => {
      const userResult = await authAPI.getCurrentUser();
      if (userResult.success) {
        if (userResult.data.user.role !== 'admin') {
          navigate('/dashboard');
          return;
        }

        // Load both applications and certificates
        const [appResult, certResult] = await Promise.all([
          applicationAPI.getAllApplications(),
          certificateAPI.getAllCertificates(),
        ]);

        if (appResult.success) {
          setApplications(appResult.data.applications);
        }
        if (certResult.success) {
          setCertificates(certResult.data.certificates);
        }
      } else {
        navigate('/login');
      }
      setLoading(false);
    };

    loadData();
  }, [navigate]);

  const handleStatusChange = async (appId, newStatus) => {
    setUpdatingId(appId);
    const result = await applicationAPI.updateStatus(appId, newStatus);

    if (result.success) {
      setApplications(
        applications.map((app) =>
          app._id === appId ? { ...app, status: newStatus } : app
        )
      );
      toast.success(`Application ${newStatus} successfully`);
    } else {
      setError(result.error);
      toast.error(result.error || 'Failed to update status');
    }
    setUpdatingId(null);
  };

  const handleCreateCertificate = async (appId) => {
    setUpdatingId(appId);
    const result = await certificateAPI.create(appId);

    if (result.success) {
      // Refresh certificates
      const certResult = await certificateAPI.getAllCertificates();
      if (certResult.success) {
        setCertificates(certResult.data.certificates);
      }
      toast.success('Certificate created successfully');
    } else {
      setError(result.error);
      toast.error(result.error || 'Failed to create certificate');
    }
    setUpdatingId(null);
  };

  const handleCertificateStatusChange = async (certificateId, nextStatus) => {
    setUpdatingId(certificateId);
    const result = await certificateAPI.updateStatus(certificateId, nextStatus);

    if (result.success) {
      setCertificates((prev) =>
        prev.map((cert) =>
          cert._id === certificateId ? { ...cert, status: nextStatus } : cert
        )
      );
      toast.success(`Certificate marked as ${nextStatus}`);
    } else {
      setError(result.error);
      toast.error(result.error || 'Failed to update certificate status');
    }
    setUpdatingId(null);
  };

  const totalApplications = applications.length;
  const approvedApplications = applications.filter((a) => a.status === 'approved').length;
  const pendingApplications = applications.filter((a) => a.status === 'pending').length;
  const revokedCertificates = certificates.filter((c) => c.status === 'revoked').length;
  const approvalRate = totalApplications
    ? Math.round((approvedApplications / totalApplications) * 100)
    : 0;
  const now = new Date();
  const monthlyApplications = applications.filter((app) => {
    const createdDate = new Date(app.createdAt);
    return createdDate.getMonth() === now.getMonth() && createdDate.getFullYear() === now.getFullYear();
  }).length;

  const filteredApplications = applications
    .filter((app) => (statusFilter === 'all' ? true : app.status === statusFilter))
    .filter((app) => {
      const query = applicationSearch.trim().toLowerCase();
      if (!query) return true;
      const haystack = `${app.childName} ${app.fatherName} ${app.motherName} ${app.appliedBy?.name || ''} ${app.appliedBy?.email || ''}`.toLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => {
      if (applicationSort === 'newest') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (applicationSort === 'oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      return a.childName.localeCompare(b.childName);
    });

  const filteredCertificates = certificates
    .filter((cert) => {
      const query = certificateSearch.trim().toLowerCase();
      if (!query) return true;
      const haystack = `${cert.childName} ${cert.certificateNumber} ${cert.issuedTo?.name || ''} ${cert.issuedBy?.name || ''} ${cert.status || ''}`.toLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
        <Header />
        <Section className="pt-32 pb-20 flex items-center">
          <Container>
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-700 border-t-slate-400 mx-auto mb-4"></div>
              <p className="text-slate-400">Loading admin dashboard...</p>
            </div>
          </Container>
        </Section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      <Header />

      <Section className="pt-24 sm:pt-32 lg:pt-40 pb-12 sm:pb-16 lg:pb-20">
        <Container>
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-slate-100">
                Admin Dashboard
              </h1>
              <p className="text-slate-400 mt-2">Manage all applications and certificates</p>
            </div>
            <Button
              onClick={() => {
                localStorage.removeItem('token');
                toast.info('Logged out successfully');
                navigate('/login');
              }}
              variant="danger"
              className="hidden sm:inline-flex"
            >
              <span className="inline-flex items-center gap-2">
                <FiLogOut />
                Logout
              </span>
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold mb-1">{totalApplications}</div>
              <div className="text-blue-100 text-sm">Total Applications</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 text-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold mb-1">{pendingApplications}</div>
              <div className="text-yellow-100 text-sm">Pending Applications</div>
            </div>
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold mb-1">{approvedApplications}</div>
              <div className="text-emerald-100 text-sm">Approved Applications</div>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold mb-1">{certificates.length}</div>
              <div className="text-purple-100 text-sm">Issued Certificates</div>
            </div>
            <div className="bg-gradient-to-br from-cyan-600 to-cyan-700 text-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold mb-1">{approvalRate}%</div>
              <div className="text-cyan-100 text-sm">Approval Rate</div>
            </div>
            <div className="bg-gradient-to-br from-rose-600 to-rose-700 text-white rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold mb-1">{revokedCertificates}</div>
              <div className="text-rose-100 text-sm">Revoked Certificates</div>
            </div>
          </div>

          <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-900/60 border border-slate-700 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">Current Month</p>
              <p className="text-2xl font-bold text-slate-100">{monthlyApplications}</p>
              <p className="text-sm text-slate-400">Applications submitted this month</p>
            </div>
            <div className="bg-slate-900/60 border border-slate-700 rounded-xl p-4">
              <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">Operational Insight</p>
              <p className="text-2xl font-bold text-slate-100">{Math.max(0, 100 - approvalRate)}%</p>
              <p className="text-sm text-slate-400">Applications needing review improvement</p>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/50">
              <p className="text-red-300">{error}</p>
            </div>
          )}

          {/* Tabs */}
          <div className="mb-8 border-b border-slate-700">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab('applications')}
                className={`pb-4 px-4 font-semibold border-b-2 transition-colors ${
                  activeTab === 'applications'
                    ? 'border-emerald-500 text-emerald-400'
                    : 'border-transparent text-slate-400 hover:text-slate-300'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <FiFileText /> Applications ({applications.length})
                </span>
              </button>
              <button
                onClick={() => setActiveTab('certificates')}
                className={`pb-4 px-4 font-semibold border-b-2 transition-colors ${
                  activeTab === 'certificates'
                    ? 'border-emerald-500 text-emerald-400'
                    : 'border-transparent text-slate-400 hover:text-slate-300'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <FiAward /> Certificates ({certificates.length})
                </span>
              </button>
            </div>
          </div>

          {/* Applications Tab */}
          {activeTab === 'applications' && (
            <div>
              {/* Filter and Controls */}
              <div className="mb-4 flex flex-wrap gap-3">
                {['all', 'pending', 'approved', 'rejected'].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      statusFilter === status
                        ? 'bg-emerald-600 text-white shadow-lg'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>

              <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2 relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={applicationSearch}
                    onChange={(e) => setApplicationSearch(e.target.value)}
                    placeholder="Search by child, parent, applicant name or email"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2.5 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <select
                  value={applicationSort}
                  onChange={(e) => setApplicationSort(e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="name">Child Name (A-Z)</option>
                </select>
              </div>

              {applications.length === 0 ? (
                <div className="bg-slate-900/50 rounded-2xl p-12 text-center border border-slate-700">
                  <p className="text-slate-400">No applications found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredApplications.map((app) => (
                    <div
                      key={app._id}
                      className="bg-slate-900/50 rounded-xl border border-slate-700 overflow-hidden hover:shadow-lg hover:shadow-slate-800/50 transition-all"
                    >
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-bold text-slate-100">
                              {app.childName}
                            </h3>
                            <p className="text-sm text-slate-400">
                              By: {app.appliedBy?.name} ({app.appliedBy?.email})
                            </p>
                          </div>
                          <div
                            className={`px-4 py-2 rounded-full border font-semibold text-sm ${getAdminApplicationStatusClass(
                              app.status
                            )}`}
                          >
                            {formatStatusLabel(app.status)}
                          </div>
                        </div>

                        {expandedId === app._id && (
                          <div className="border-t border-slate-700 pt-4 mt-4">
                            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                              <p>
                                <span className="text-slate-400">DOB:</span>
                                <br />
                                <span className="font-medium text-slate-100">
                                  {new Date(app.dateOfBirth).toLocaleDateString()}
                                </span>
                              </p>
                              <p>
                                <span className="text-slate-400">Father:</span>
                                <br />
                                <span className="font-medium text-slate-100">{app.fatherName}</span>
                              </p>
                              <p>
                                <span className="text-slate-400">Mother:</span>
                                <br />
                                <span className="font-medium text-slate-100">{app.motherName}</span>
                              </p>
                              <p>
                                <span className="text-slate-400">Hospital:</span>
                                <br />
                                <span className="font-medium text-slate-100">{app.hospitalName}</span>
                              </p>
                            </div>

                            {app.status === 'pending' && (
                              <div className="flex gap-3">
                                <Button
                                  onClick={() => handleStatusChange(app._id, 'approved')}
                                  disabled={updatingId === app._id}
                                  variant="secondary"
                                  fullWidth
                                >
                                  <span className="inline-flex items-center gap-2">
                                    <FiCheckCircle /> Approve
                                  </span>
                                </Button>
                                <Button
                                  onClick={() => handleStatusChange(app._id, 'rejected')}
                                  disabled={updatingId === app._id}
                                  variant="danger"
                                  fullWidth
                                >
                                  <span className="inline-flex items-center gap-2">
                                    <FiXCircle /> Reject
                                  </span>
                                </Button>
                              </div>
                            )}

                            {app.status === 'approved' && (
                              <Button
                                onClick={() => handleCreateCertificate(app._id)}
                                disabled={updatingId === app._id}
                                fullWidth
                              >
                                <span className="inline-flex items-center gap-2">
                                  <FiAward /> Create Certificate
                                </span>
                              </Button>
                            )}
                          </div>
                        )}

                        <button
                          onClick={() =>
                            setExpandedId(expandedId === app._id ? null : app._id)
                          }
                          className="mt-4 text-emerald-400 font-medium hover:text-emerald-300 transition-colors inline-flex items-center gap-2"
                        >
                          {expandedId === app._id ? (
                            <>
                              <FiChevronDown className="text-lg" /> Hide details
                            </>
                          ) : (
                            <>
                              <FiChevronRight className="text-lg" /> Show details
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Certificates Tab */}
          {activeTab === 'certificates' && (
            <div>
              <div className="mb-6 relative max-w-xl">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={certificateSearch}
                  onChange={(e) => setCertificateSearch(e.target.value)}
                  placeholder="Search by child name, certificate number, issuer, status"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2.5 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {filteredCertificates.length === 0 ? (
                <div className="bg-slate-900/50 rounded-2xl p-12 text-center border border-slate-700">
                  <p className="text-slate-400">No certificates found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredCertificates.map((cert) => (
                    <div
                      key={cert._id}
                      className="bg-slate-900/50 rounded-xl border border-slate-700 overflow-hidden hover:shadow-lg hover:shadow-slate-800/50 transition-all"
                    >
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-bold text-slate-100">
                              {cert.childName}
                            </h3>
                            <p className="text-sm text-slate-400">
                              Certificate: {cert.certificateNumber}
                            </p>
                          </div>
                          <div className={`px-4 py-2 rounded-full border font-semibold text-sm ${
                            cert.status === 'revoked'
                              ? 'bg-red-500/20 text-red-300 border-red-500/50'
                              : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                          }`}>
                            {cert.status === 'revoked' ? 'Revoked' : 'Issued'}
                          </div>
                        </div>

                        {expandedId === cert._id && (
                          <div className="border-t border-slate-700 pt-4 mt-4">
                            <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                              <p>
                                <span className="text-slate-400">DOB:</span>
                                <br />
                                <span className="font-medium text-slate-100">
                                  {new Date(cert.dateOfBirth).toLocaleDateString()}
                                </span>
                              </p>
                              <p>
                                <span className="text-slate-400">Father:</span>
                                <br />
                                <span className="font-medium text-slate-100">{cert.fatherName}</span>
                              </p>
                              <p>
                                <span className="text-slate-400">Mother:</span>
                                <br />
                                <span className="font-medium text-slate-100">{cert.motherName}</span>
                              </p>
                              <p>
                                <span className="text-slate-400">Issued By:</span>
                                <br />
                                <span className="font-medium text-slate-100">{cert.issuedBy?.name}</span>
                              </p>
                              <p>
                                <span className="text-slate-400">Status:</span>
                                <br />
                                <span className="font-medium text-slate-100 capitalize">{cert.status || 'issued'}</span>
                              </p>
                            </div>

                            <div className="max-w-xs">
                              <Button
                                variant={cert.status === 'revoked' ? 'secondary' : 'danger'}
                                fullWidth
                                disabled={updatingId === cert._id}
                                onClick={() =>
                                  handleCertificateStatusChange(
                                    cert._id,
                                    cert.status === 'revoked' ? 'issued' : 'revoked'
                                  )
                                }
                              >
                                {cert.status === 'revoked' ? 'Restore Certificate' : 'Revoke Certificate'}
                              </Button>
                            </div>
                          </div>
                        )}

                        <button
                          onClick={() =>
                            setExpandedId(expandedId === cert._id ? null : cert._id)
                          }
                          className="mt-4 text-emerald-400 font-medium hover:text-emerald-300 transition-colors inline-flex items-center gap-2"
                        >
                          {expandedId === cert._id ? (
                            <>
                              <FiChevronDown className="text-lg" /> Hide details
                            </>
                          ) : (
                            <>
                              <FiChevronRight className="text-lg" /> Show details
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </Container>
      </Section>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
