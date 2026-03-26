import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiClock, FiCheck, FiX, FiChevronDown, FiChevronRight, FiClipboard } from 'react-icons/fi';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Container from '../components/Container';
import Section from '../components/Section';
import Button from '../components/Button';
import PanelCard from '../components/PanelCard';
import { applicationAPI } from '../lib/api';
import { getApplicationStatusClass, formatStatusLabel } from '../lib/statusMeta';

/**
 * Track Applications Page
 * View all user's applications and their status
 */
const TrackApplications = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    const result = await applicationAPI.getMyApplications();
    if (result.success) {
      setApplications(result.data.application);
    } else {
      setError(result.error);
      toast.error(result.error || 'Failed to fetch applications');
    }
    setLoading(false);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <FiClock className="text-xl" />;
      case 'approved':
        return <FiCheck className="text-xl" />;
      case 'rejected':
        return <FiX className="text-xl" />;
      default:
        return <FiClock className="text-xl" />;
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
              <p className="text-slate-300">Loading your applications...</p>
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
                Track Your Applications
              </h1>
              <p className="text-slate-400 text-lg">
                Monitor the status of your birth certificate applications
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 rounded-lg bg-red-950 border border-red-800">
                <p className="text-red-200">{error}</p>
              </div>
            )}

            {applications.length === 0 ? (
              <PanelCard className="rounded-2xl p-12 text-center">
                <div className="flex justify-center mb-4"><FiClipboard className="text-6xl text-slate-400" /></div>
                <h3 className="text-2xl font-bold text-white mb-2">No Applications</h3>
                <p className="text-slate-400 mb-6">
                  You haven't submitted any applications yet. Start by applying for a birth certificate!
                </p>
                <Button onClick={() => navigate('/apply')}>
                  Apply Now
                </Button>
              </PanelCard>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <PanelCard
                    key={app._id}
                    className="hover:shadow-lg transition-shadow"
                  >
                    {/* Header */}
                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="text-3xl">
                              {getStatusIcon(app.status)}
                            </span>
                            <div>
                              <h3 className="text-xl font-bold text-slate-100">
                                {app.childName}
                              </h3>
                              <p className="text-sm text-slate-400">
                                Applied on {new Date(app.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div
                            className={`inline-block px-4 py-2 rounded-full border font-semibold text-sm ${getApplicationStatusClass(
                              app.status
                            )}`}
                          >
                            {formatStatusLabel(app.status)}
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            setExpandedId(expandedId === app._id ? null : app._id)
                          }
                          className="text-slate-400 hover:text-slate-200 transition-colors"
                        >
                          {expandedId === app._id ? <FiChevronDown /> : <FiChevronRight />}
                        </button>
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expandedId === app._id && (
                      <div className="border-t border-slate-700 bg-slate-900 p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          {/* Child Info */}
                          <div>
                            <h4 className="font-semibold text-slate-100 mb-3">
                              Child Information
                            </h4>
                            <div className="space-y-2 text-sm">
                              <p>
                                <span className="text-slate-400">Date of Birth:</span>
                                <br />
                                <span className="font-medium">
                                  {new Date(app.dateOfBirth).toLocaleDateString()}
                                </span>
                              </p>
                              <p>
                                <span className="text-slate-400">Place of Birth:</span>
                                <br />
                                <span className="font-medium">{app.placeOfBirth}</span>
                              </p>
                            </div>
                          </div>

                          {/* Parents Info */}
                          <div>
                            <h4 className="font-semibold text-slate-100 mb-3">
                              Parents Information
                            </h4>
                            <div className="space-y-2 text-sm">
                              <p>
                                <span className="text-slate-400">Father:</span>
                                <br />
                                <span className="font-medium">{app.fatherName}</span>
                              </p>
                              <p>
                                <span className="text-slate-400">Mother:</span>
                                <br />
                                <span className="font-medium">{app.motherName}</span>
                              </p>
                            </div>
                          </div>

                          {/* Birth Details */}
                          <div className="sm:col-span-2">
                            <h4 className="font-semibold text-slate-100 mb-3">
                              Birth Details
                            </h4>
                            <div className="space-y-2 text-sm">
                              <p>
                                <span className="text-slate-400">Hospital:</span>
                                <br />
                                <span className="font-medium">{app.hospitalName}</span>
                              </p>
                              <p>
                                <span className="text-slate-400">Address:</span>
                                <br />
                                <span className="font-medium">{app.address}</span>
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        {app.status === 'approved' && (
                          <div className="mt-6 flex gap-3">
                            <Button
                              onClick={() => navigate('/certificates')}
                              className="flex-1"
                            >
                              View My Certificates
                            </Button>
                          </div>
                        )}
                      </div>
                    )}
                  </PanelCard>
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

export default TrackApplications;
