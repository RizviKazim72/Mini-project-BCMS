import { useState } from 'react';
import { toast } from 'react-toastify';
import { FiX, FiCheck, FiShield } from 'react-icons/fi';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Container from '../components/Container';
import Section from '../components/Section';
import Button from '../components/Button';
import { certificateAPI } from '../lib/api';

/**
 * Verify Certificate Page
 * Public page to verify certificate authenticity
 */
const VerifyCertificate = () => {
  const [certificateNumber, setCertificateNumber] = useState('');
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setCertificate(null);
    setSearched(false);

    if (!certificateNumber.trim()) {
      setError('Please enter a certificate number');
      toast.warning('Please enter certificate number');
      return;
    }

    setLoading(true);
    const result = await certificateAPI.verify(certificateNumber);

    if (result.success) {
      setCertificate(result.data.certificate);
      toast.success('Certificate verified');
    } else {
      setError(result.error);
      toast.error(result.error || 'Certificate not found');
    }

    setSearched(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      <Header />

      <Section className="pt-24 sm:pt-32 lg:pt-40 pb-12 sm:pb-16 lg:pb-20">
        <Container>
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Verify Certificate
              </h1>
              <p className="text-slate-400 text-lg">
                Enter a certificate number to verify its authenticity
              </p>
            </div>

            {/* Search Form */}
            <div className="bg-slate-800 rounded-2xl p-8 sm:p-10 shadow-xl border border-slate-700 mb-8">
              <form onSubmit={handleSearch} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-3">
                    Certificate Number
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={certificateNumber}
                      onChange={(e) => setCertificateNumber(e.target.value)}
                      placeholder="e.g., CERT-2024-00001"
                      className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                    <Button
                      type="submit"
                      disabled={loading}
                      className={loading ? 'opacity-50 cursor-not-allowed' : ''}
                    >
                      {loading ? 'Searching...' : 'Verify'}
                    </Button>
                  </div>
                </div>
              </form>

              {/* Error Message */}
              {error && searched && (
                <div className="mt-6 p-4 rounded-lg bg-red-950 border border-red-800">
                  <div className="flex gap-3">
                    <FiX className="text-2xl text-red-400 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-red-200">Certificate Not Found</p>
                      <p className="text-red-300 text-sm mt-1">{error}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Certificate Details */}
            {certificate && (
              <div className="bg-slate-800 rounded-2xl overflow-hidden shadow-xl border border-emerald-700">
                {/* Success Banner */}
                <div className="bg-gradient-to-r from-emerald-600 to-cyan-600 p-6 text-white">
                  <div className="flex items-center gap-3">
                    <FiCheck className="text-3xl flex-shrink-0" />
                    <div>
                      <h3 className="text-xl font-bold">Certificate Verified</h3>
                      <p className="text-emerald-100 text-sm">
                        This certificate is authentic and registered in our system
                      </p>
                    </div>
                  </div>
                </div>

                {/* Certificate Content */}
                <div className="p-8">
                  {/* Certificate Header */}
                  <div className="border-b-2 border-dashed border-gray-300 pb-8 mb-8 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                      BIRTH CERTIFICATE
                    </h2>
                    <p className="text-gray-600">
                      Official Record of Birth - Certified Copy
                    </p>
                  </div>

                  {/* Certificate Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                    {/* Child Information */}
                    <div>
                      <h4 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-4">
                        Child Information
                      </h4>
                      <div className="space-y-3">
                        <p>
                          <span className="text-gray-600">Full Name:</span>
                          <br />
                          <span className="text-lg font-semibold text-gray-900">
                            {certificate.childName}
                          </span>
                        </p>
                        <p>
                          <span className="text-gray-600">Date of Birth:</span>
                          <br />
                          <span className="font-medium text-gray-900">
                            {new Date(certificate.dateOfBirth).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </span>
                        </p>
                        <p>
                          <span className="text-gray-600">Place of Birth:</span>
                          <br />
                          <span className="font-medium text-gray-900">
                            {certificate.placeOfBirth}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Parent Information */}
                    <div>
                      <h4 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-4">
                        Parent Information
                      </h4>
                      <div className="space-y-3">
                        <p>
                          <span className="text-gray-600">Father's Name:</span>
                          <br />
                          <span className="font-medium text-gray-900">
                            {certificate.fatherName}
                          </span>
                        </p>
                        <p>
                          <span className="text-gray-600">Mother's Name:</span>
                          <br />
                          <span className="font-medium text-gray-900">
                            {certificate.motherName}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Certificate Information */}
                    <div>
                      <h4 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-4">
                        Certificate Information
                      </h4>
                      <div className="space-y-3">
                        <p>
                          <span className="text-gray-600">Certificate Number:</span>
                          <br />
                          <span className="font-mono font-bold text-gray-900">
                            {certificate.certificateNumber}
                          </span>
                        </p>
                        <p>
                          <span className="text-gray-600">Issue Date:</span>
                          <br />
                          <span className="font-medium text-gray-900">
                            {new Date(certificate.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Issuing Authority */}
                    <div>
                      <h4 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-4">
                        Issuing Authority
                      </h4>
                      <div className="space-y-3">
                        <p>
                          <span className="text-gray-600">Issued By:</span>
                          <br />
                          <span className="font-medium text-gray-900">
                            {certificate.issuedBy?.name}
                          </span>
                        </p>
                        <p>
                          <span className="text-gray-600">Email:</span>
                          <br />
                          <span className="font-medium text-gray-900">
                            {certificate.issuedBy?.email}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Verification Badge */}
                  <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg p-6 text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <FiShield className="text-2xl text-emerald-700" />
                      <span className="font-bold text-emerald-900">VERIFIED</span>
                    </div>
                    <p className="text-sm text-emerald-700">
                      This certificate has been verified and is authentic. Certificate details are
                      accurate as per government records.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Info Section */}
            <div className="mt-12 bg-slate-800 border border-slate-700 rounded-xl p-8">
              <h3 className="text-lg font-bold text-white mb-4">How to Use</h3>
              <ul className="space-y-2 text-slate-300 text-sm">
                <li>• Enter the certificate number shown on your birth certificate</li>
                <li>• The system will verify its authenticity</li>
                <li>• You can share this verification link with anyone who needs to verify</li>
                <li>• Certificate numbers are unique and cannot be duplicated</li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Footer />
    </div>
  );
};

export default VerifyCertificate;
