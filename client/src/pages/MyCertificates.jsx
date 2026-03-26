import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiDownload, FiChevronDown, FiChevronRight, FiFileText, FiCheck, FiShare2 } from 'react-icons/fi';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Container from '../components/Container';
import Section from '../components/Section';
import Button from '../components/Button';
import { certificateAPI } from '../lib/api';
import { generateCertificatePdf } from '../lib/pdf/certificatePdf';

/**
 * My Certificates Page
 * View all certificates issued to the user
 */
const MyCertificates = () => {
  const navigate = useNavigate();
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    setLoading(true);
    const result = await certificateAPI.getMyCertificates();
    if (result.success) {
      setCertificates(result.data.certificates);
    } else {
      setError(result.error);
      toast.error(result.error || 'Failed to fetch certificates');
    }
    setLoading(false);
  };

  // Delegates PDF rendering to a dedicated utility so UI logic stays focused.
  const handleDownload = (cert) => {
    try {
      generateCertificatePdf(cert);
      toast.success('Certificate PDF downloaded');
    } catch (downloadError) {
      toast.error('Failed to generate PDF');
    }
  };

  const handleShare = async (certNumber) => {
    const verifyUrl = `${window.location.origin}/verify`;
    const shareText = `Verify certificate ${certNumber} on BCMS: ${verifyUrl}`;

    try {
      await navigator.clipboard.writeText(shareText);
      toast.success('Verification link copied');
    } catch (copyError) {
      toast.info(`Certificate Number: ${certNumber}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
        <Header />
        <Section className="pt-32 pb-20 flex items-center">
          <Container>
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-600/30 border-t-emerald-500 mx-auto mb-4"></div>
              <p className="text-slate-300">Loading your certificates...</p>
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
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                My Certificates
              </h1>
              <p className="text-slate-400 text-lg">
                View and download your issued birth certificates
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 rounded-lg bg-red-950 border border-red-800">
                <p className="text-red-200">{error}</p>
              </div>
            )}

            {certificates.length === 0 ? (
              <div className="bg-slate-800 rounded-2xl p-12 text-center border border-slate-700">
                <div className="flex justify-center mb-4"><FiFileText className="text-6xl text-slate-400" /></div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  No Certificates Yet
                </h3>
                <p className="text-slate-400 mb-6">
                  Your certificates will appear here once your applications are approved and
                  processed.
                </p>
                <Button onClick={() => navigate('/track')}>
                  View Applications
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {certificates.map((cert) => (
                  <div
                    key={cert._id}
                    className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    {/* Header */}
                    <div className="p-6 bg-gradient-to-r from-slate-700 to-slate-600">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-4">
                            <FiCheck className="text-3xl text-emerald-400" />
                            <div>
                              <h3 className="text-xl font-bold text-white">
                                {cert.childName}
                              </h3>
                              <p className="text-sm text-slate-300">
                                Certificate #{cert.certificateNumber}
                              </p>
                            </div>
                          </div>
                          <div className="inline-block px-4 py-2 rounded-full bg-emerald-900/30 border border-emerald-700 text-emerald-300 font-semibold text-sm">
                            Issued
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            setExpandedId(expandedId === cert._id ? null : cert._id)
                          }
                          className="text-slate-400 hover:text-slate-200 transition-colors"
                        >
                          {expandedId === cert._id ? <FiChevronDown /> : <FiChevronRight />}
                        </button>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expandedId === cert._id && (
                      <div className="border-t border-slate-700 bg-slate-900 p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                          {/* Certificate Info */}
                          <div>
                            <h4 className="font-semibold text-slate-100 mb-3">
                              Certificate Details
                            </h4>
                            <div className="space-y-2 text-sm bg-slate-800 p-4 rounded-lg border border-slate-700">
                              <p>
                                <span className="text-slate-400">Certificate Number:</span>
                                <br />
                                <span className="font-mono font-medium text-slate-100">
                                  {cert.certificateNumber}
                                </span>
                              </p>
                              <p>
                                <span className="text-slate-400">Issued Date:</span>
                                <br />
                                <span className="font-medium text-slate-100">
                                  {new Date(cert.createdAt).toLocaleDateString()}
                                </span>
                              </p>
                              <p>
                                <span className="text-slate-400">Issued By:</span>
                                <br />
                                <span className="font-medium text-slate-100">{cert.issuedBy?.name}</span>
                              </p>
                            </div>
                          </div>

                          {/* Child Info */}
                          <div>
                            <h4 className="font-semibold text-slate-100 mb-3">
                              Child Information
                            </h4>
                            <div className="space-y-2 text-sm bg-slate-800 p-4 rounded-lg border border-slate-700">
                              <p>
                                <span className="text-slate-400">Name:</span>
                                <br />
                                <span className="font-medium text-slate-100">{cert.childName}</span>
                              </p>
                              <p>
                                <span className="text-slate-400">Date of Birth:</span>
                                <br />
                                <span className="font-medium text-slate-100">
                                  {new Date(cert.dateOfBirth).toLocaleDateString()}
                                </span>
                              </p>
                              <p>
                                <span className="text-slate-400">Place of Birth:</span>
                                <br />
                                <span className="font-medium text-slate-100">{cert.placeOfBirth}</span>
                              </p>
                            </div>
                          </div>

                          {/* Parents Info */}
                          <div>
                            <h4 className="font-semibold text-slate-100 mb-3">
                              Parent Information
                            </h4>
                            <div className="space-y-2 text-sm bg-slate-800 p-4 rounded-lg border border-slate-700">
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
                            </div>
                          </div>

                          {/* Actions */}
                          <div>
                            <h4 className="font-semibold text-slate-100 mb-3">Actions</h4>
                            <div className="space-y-2">
                              <Button
                                onClick={() => handleDownload(cert)}
                                fullWidth
                              >
                                <span className="inline-flex items-center gap-2">
                                  <FiDownload /> Download PDF
                                </span>
                              </Button>
                              <Button
                                variant="outline"
                                fullWidth
                                onClick={() => handleShare(cert.certificateNumber)}
                              >
                                <span className="inline-flex items-center gap-2">
                                  <FiShare2 /> Share Certificate
                                </span>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </Container>
      </Section>

      <Footer />
    </div>
  );
};

export default MyCertificates;
