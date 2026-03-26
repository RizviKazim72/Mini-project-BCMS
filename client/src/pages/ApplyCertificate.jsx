import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import Container from '../components/Container';
import Section from '../components/Section';
import Button from '../components/Button';
import Input from '../components/Input';
import { applicationAPI } from '../lib/api';

/**
 * Apply for Birth Certificate Page
 * Form to submit birth certificate application
 */
const ApplyCertificate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    childName: '',
    fatherName: '',
    motherName: '',
    dateOfBirth: '',
    placeOfBirth: '',
    hospitalName: '',
    address: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.childName.trim()) newErrors.childName = 'Child name is required';
    if (!formData.fatherName.trim()) newErrors.fatherName = 'Father name is required';
    if (!formData.motherName.trim()) newErrors.motherName = 'Mother name is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.placeOfBirth.trim()) newErrors.placeOfBirth = 'Place of birth is required';
    if (!formData.hospitalName.trim()) newErrors.hospitalName = 'Hospital name is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';

    const dob = new Date(formData.dateOfBirth);
    if (dob > new Date()) {
      newErrors.dateOfBirth = 'Date of birth cannot be in the future';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      toast.warning('Please fix form errors before submit');
      return;
    }

    setLoading(true);

    const result = await applicationAPI.create(formData);

    if (result.success) {
      setSuccess('Application submitted successfully! You can track it from your dashboard.');
      toast.success('Application submitted');
      setFormData({
        childName: '',
        fatherName: '',
        motherName: '',
        dateOfBirth: '',
        placeOfBirth: '',
        hospitalName: '',
        address: '',
      });
      setTimeout(() => navigate('/track'), 2000);
    } else {
      setError(result.error);
      toast.error(result.error || 'Application submission failed');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      <Header />

      <Section className="pt-24 sm:pt-32 lg:pt-40 pb-12 sm:pb-16 lg:pb-20">
        <Container size="lg">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Request Birth Certificate
              </h1>
              <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                Fill out this form with accurate details of the child's birth to apply for a birth certificate
              </p>
            </div>

            {/* Form Card */}
            <div className="bg-slate-900 rounded-2xl p-8 sm:p-10 shadow-2xl border border-slate-800">
              {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-950 border border-red-800">
                  <p className="text-red-200 text-sm font-medium">{error}</p>
                </div>
              )}
              {success && (
                <div className="mb-6 p-4 rounded-lg bg-emerald-950 border border-emerald-800">
                  <p className="text-emerald-200 text-sm font-medium">{success}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Child Information */}
                <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                  <h3 className="text-lg font-semibold text-white mb-4">Child Information</h3>
                  <div className="space-y-4">
                    <Input
                      label="Child's Full Name"
                      type="text"
                      name="childName"
                      placeholder="e.g., Rajesh Kumar"
                      value={formData.childName}
                      onChange={handleChange}
                      error={errors.childName}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Date of Birth"
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        error={errors.dateOfBirth}
                      />
                      <Input
                        label="Place of Birth"
                        type="text"
                        name="placeOfBirth"
                        placeholder="e.g., Delhi, Haryana"
                        value={formData.placeOfBirth}
                        onChange={handleChange}
                        error={errors.placeOfBirth}
                      />
                    </div>
                  </div>
                </div>

                {/* Parents Information */}
                <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                  <h3 className="text-lg font-semibold text-white mb-4">Parents Information</h3>
                  <div className="space-y-4">
                    <Input
                      label="Father's Full Name"
                      type="text"
                      name="fatherName"
                      placeholder="e.g., Rajesh Kumar Singh"
                      value={formData.fatherName}
                      onChange={handleChange}
                      error={errors.fatherName}
                    />
                    <Input
                      label="Mother's Full Name"
                      type="text"
                      name="motherName"
                      placeholder="e.g., Priya Sharma"
                      value={formData.motherName}
                      onChange={handleChange}
                      error={errors.motherName}
                    />
                  </div>
                </div>

                {/* Birth Details */}
                <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
                  <h3 className="text-lg font-semibold text-white mb-4">Birth Details</h3>
                  <div className="space-y-4">
                    <Input
                      label="Hospital/Birth Center Name"
                      type="text"
                      name="hospitalName"
                      placeholder="e.g., Apollo Hospital, Delhi"
                      value={formData.hospitalName}
                      onChange={handleChange}
                      error={errors.hospitalName}
                    />
                    <Input
                      label="Complete Address"
                      type="text"
                      name="address"
                      placeholder="e.g., 123 Main Road, Sector 5, Delhi, 110001"
                      value={formData.address}
                      onChange={handleChange}
                      error={errors.address}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex gap-4 pt-2">
                  <Button
                    type="button"
                    onClick={() => navigate('/dashboard')}
                    variant="outline"
                    fullWidth
                  >
                    Go Back
                  </Button>
                  <Button
                    type="submit"
                    variant="secondary"
                    fullWidth
                    disabled={loading}
                    className={loading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-2xl hover:shadow-emerald-500/60 transition-all duration-300 transform hover:scale-105'}
                  >
                    {loading ? 'Submitting...' : 'Submit Application'}
                  </Button>
                </div>
              </form>
            </div>

            {/* Info Card */}
            <div className="mt-8 bg-slate-900 border border-slate-800 rounded-xl p-6">
              <div className="flex gap-4">
                <div>
                  <h4 className="font-semibold text-white mb-2">What happens next?</h4>
                  <ul className="text-sm text-slate-300 space-y-1">
                    <li>• Your application will be reviewed within 3-5 business days</li>
                    <li>• You'll receive updates via email about your application status</li>
                    <li>• Once approved, your certificate will be available for download</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Footer />
    </div>
  );
};

export default ApplyCertificate;
