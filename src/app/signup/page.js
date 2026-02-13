'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState('mobile'); // mobile, otp, onboarding
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    ventureName: '', tagline: '', founded: '', hq: '', category: '',
    stage: '', arr: '', customers: '', teamSize: '',
    problemSolved: '', solution: '',
    seeking1: '', seeking2: '', seeking3: '',
    offering1: '', offering2: '', offering3: '',
    founderName: '', role: '', email: '', linkedin: '', bio: '',
  });

  const totalSteps = 5;

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSendOTP = () => {
    if (mobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleVerifyOTP = () => {
    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    setError('');
    setStep('onboarding');
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, mobile }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Signup failed');
        return;
      }
      router.push('/community');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'mobile') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full card-shadow animate-in">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl bg-green-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🚀</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Join Liftoff.ai</h1>
            <p className="text-gray-600">Register to build your venture profile</p>
          </div>
          {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">{error}</div>}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Mobile Number</label>
              <div className="flex gap-2">
                <div className="px-4 py-3 bg-gray-100 rounded-lg text-gray-700 font-semibold">+91</div>
                <input
                  type="tel"
                  placeholder="Enter 10-digit mobile"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">We&apos;ll verify this number with OTP</p>
            </div>
            <button onClick={handleSendOTP} className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
              Continue with Registration
            </button>
            <div className="text-center">
              <button onClick={() => router.push('/login')} className="text-sm text-purple-600 hover:underline">&larr; Back to Sign In</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'otp') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full card-shadow animate-in">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl bg-green-100 flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">📱</span>
            </div>
            <h1 className="text-2xl font-bold mb-2">Verify OTP</h1>
            <p className="text-gray-600">Enter the 6-digit code sent to</p>
            <p className="font-semibold text-purple-600">+91 {mobile}</p>
          </div>
          {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">{error}</div>}
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-2xl font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button onClick={handleVerifyOTP} className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all">
              Verify & Continue
            </button>
            <div className="text-center">
              <button onClick={() => setStep('mobile')} className="text-sm text-purple-600 hover:underline">&larr; Change Mobile Number</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Onboarding form
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-8 max-w-3xl w-full card-shadow animate-in max-h-[90vh] overflow-y-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Build Your Venture Profile</h2>
            <span className="text-sm font-semibold text-purple-600">Step {currentStep} of {totalSteps}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${(currentStep / totalSteps) * 100}%` }}></div>
          </div>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">{error}</div>}

        {currentStep === 1 && (
          <div className="space-y-6 animate-in">
            <h3 className="text-xl font-bold mb-4">Basic Information</h3>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Venture Name <span className="text-red-500">*</span></label>
              <input type="text" placeholder="e.g., Chikankari Exports India" value={formData.ventureName} onChange={(e) => updateFormData('ventureName', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">One-Line Tagline <span className="text-red-500">*</span></label>
              <input type="text" placeholder="e.g., Traditional Lucknowi Chikankari embroidery exports..." value={formData.tagline} onChange={(e) => updateFormData('tagline', e.target.value)} maxLength={150} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
              <div className="text-xs text-gray-500 mt-1 text-right">{formData.tagline.length}/150</div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Founded Year <span className="text-red-500">*</span></label>
                <input type="number" placeholder="2021" value={formData.founded} onChange={(e) => updateFormData('founded', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Headquarters <span className="text-red-500">*</span></label>
                <input type="text" placeholder="e.g., Lucknow" value={formData.hq} onChange={(e) => updateFormData('hq', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Primary Category <span className="text-red-500">*</span></label>
              <select value={formData.category} onChange={(e) => updateFormData('category', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option value="">Select category</option>
                <option value="B2B SaaS">B2B SaaS</option>
                <option value="HealthTech">HealthTech</option>
                <option value="EdTech">EdTech</option>
                <option value="AgriTech">AgriTech</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Exports">Exports</option>
                <option value="Retail Tech">Retail Tech</option>
                <option value="FinTech">FinTech</option>
                <option value="Logistics">Logistics</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6 animate-in">
            <h3 className="text-xl font-bold mb-4">Traction & Metrics</h3>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Current Stage <span className="text-red-500">*</span></label>
              <select value={formData.stage} onChange={(e) => updateFormData('stage', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option value="">Select stage</option>
                <option value="Idea">Idea</option>
                <option value="MVP">MVP</option>
                <option value="Early Traction">Early Traction</option>
                <option value="Revenue / Traction">Revenue / Traction</option>
                <option value="Growth">Growth</option>
                <option value="Scale">Scale</option>
              </select>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Annual Revenue (ARR/Turnover)</label>
                <input type="text" placeholder="e.g., ₹8.5 Cr" value={formData.arr} onChange={(e) => updateFormData('arr', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Number of Customers</label>
                <input type="number" placeholder="e.g., 47" value={formData.customers} onChange={(e) => updateFormData('customers', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Team Size</label>
              <input type="number" placeholder="e.g., 85" value={formData.teamSize} onChange={(e) => updateFormData('teamSize', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6 animate-in">
            <h3 className="text-xl font-bold mb-4">Problem & Solution</h3>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">What Problem Do You Solve? <span className="text-red-500">*</span></label>
              <textarea placeholder="Describe the core problem..." value={formData.problemSolved} onChange={(e) => updateFormData('problemSolved', e.target.value)} rows="4" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Your Solution <span className="text-red-500">*</span></label>
              <textarea placeholder="How does your product/service solve this?" value={formData.solution} onChange={(e) => updateFormData('solution', e.target.value)} rows="4" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-6 animate-in">
            <h3 className="text-xl font-bold mb-4">Community Engagement</h3>
            <div className="bg-purple-50 rounded-lg p-4 border border-purple-200 mb-6">
              <h4 className="font-semibold text-purple-900 mb-2">What Are You Looking For?</h4>
              <p className="text-sm text-purple-800">Be specific about the help you need</p>
            </div>
            {['seeking1', 'seeking2', 'seeking3'].map((field, i) => (
              <div key={field}>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Help Request #{i + 1} {i === 0 && <span className="text-red-500">*</span>}</label>
                <input type="text" placeholder={`e.g., ${['Direct buyer connections', 'Export financing', 'Trade compliance consultants'][i]}`} value={formData[field]} onChange={(e) => updateFormData(field, e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
              </div>
            ))}
            <div className="bg-green-50 rounded-lg p-4 border border-green-200 mt-6 mb-6">
              <h4 className="font-semibold text-green-900 mb-2">What Can You Help Others With?</h4>
              <p className="text-sm text-green-800">Share your expertise</p>
            </div>
            {['offering1', 'offering2', 'offering3'].map((field, i) => (
              <div key={field}>
                <label className="block text-sm font-semibold mb-2 text-gray-700">I Can Help With #{i + 1}</label>
                <input type="text" placeholder={`e.g., ${['Artisan network building', 'Quality control', 'Export scheme navigation'][i]}`} value={formData[field]} onChange={(e) => updateFormData(field, e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
              </div>
            ))}
          </div>
        )}

        {currentStep === 5 && (
          <div className="space-y-6 animate-in">
            <h3 className="text-xl font-bold mb-4">Your Information</h3>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Full Name <span className="text-red-500">*</span></label>
              <input type="text" placeholder="e.g., Gagandeep Singh" value={formData.founderName} onChange={(e) => updateFormData('founderName', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Your Role <span className="text-red-500">*</span></label>
              <input type="text" placeholder="e.g., Founder & Managing Director" value={formData.role} onChange={(e) => updateFormData('role', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Email <span className="text-red-500">*</span></label>
              <input type="email" placeholder="your.email@company.com" value={formData.email} onChange={(e) => updateFormData('email', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">LinkedIn Profile (optional)</label>
              <input type="url" placeholder="linkedin.com/in/yourprofile" value={formData.linkedin} onChange={(e) => updateFormData('linkedin', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Short Bio <span className="text-red-500">*</span></label>
              <textarea placeholder="Tell us about your background..." value={formData.bio} onChange={(e) => updateFormData('bio', e.target.value)} rows="4" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <p className="text-sm text-blue-800">Your verified mobile: <span className="font-semibold">+91 {mobile}</span></p>
            </div>
          </div>
        )}

        <div className="flex gap-4 mt-8 pt-8 border-t border-gray-200">
          {currentStep > 1 && (
            <button onClick={() => setCurrentStep(s => s - 1)} className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all">
              &larr; Previous
            </button>
          )}
          {currentStep < totalSteps && (
            <button onClick={() => setCurrentStep(s => s + 1)} className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
              Continue &rarr;
            </button>
          )}
          {currentStep === totalSteps && (
            <button onClick={handleSubmit} disabled={loading} className="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50">
              {loading ? 'Creating Profile...' : 'Complete Profile'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
