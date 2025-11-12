import { useState, useRef } from 'react';
import uploadIcon from '../assets/upload-icon.svg';

const TicketForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    githubUsername: '',
    avatar: null,
  });

  const [errors, setErrors] = useState({});
  const [isDragging, setIsDragging] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const fileInputRef = useRef(null);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateFileSize = (file) => {
    const maxSize = 500 * 1024; // 500KB
    return file.size <= maxSize;
  };

  const validateFileType = (file) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    return validTypes.includes(file.type);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileSelect = (file) => {
    const newErrors = {};

    if (!validateFileType(file)) {
      newErrors.avatar = 'Upload your photo (JPG or PNG, max size: 500KB).';
      setErrors(prev => ({ ...prev, ...newErrors }));
      return;
    }

    if (!validateFileSize(file)) {
      newErrors.avatar = 'File too large. Please upload a photo under 500KB.';
      setErrors(prev => ({ ...prev, ...newErrors }));
      return;
    }

    setFormData(prev => ({ ...prev, avatar: file }));
    setErrors(prev => ({ ...prev, avatar: '' }));

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validate all fields
    if (!formData.avatar) {
      newErrors.avatar = 'Upload your photo (JPG or PNG, max size: 500KB).';
    }
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter a valid email address.';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.githubUsername.trim()) {
      newErrors.githubUsername = 'Please enter your GitHub username.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit form
    onSubmit({ ...formData, avatarPreview });
  };
  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-6">
      {/* Upload Avatar */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-text-primary">
          Upload Avatar
        </label>
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all cursor-pointer ${
            isDragging
              ? 'border-primary bg-primary/5'
              : errors.avatar
              ? 'border-error bg-error/5'
              : 'border-border-color hover:border-primary/50 hover:bg-input-bg/30'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png"
            onChange={handleFileInputChange}
            className="hidden"
          />
          {avatarPreview ? (
            <div className="flex flex-col items-center space-y-3">
              <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-primary/30">
                <img 
                  src={avatarPreview} 
                  alt="Avatar preview" 
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-text-primary text-sm font-medium">
                Click to change photo
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-3">
              <div className="w-12 h-12 rounded-lg bg-input-bg flex items-center justify-center">
                <img src={uploadIcon} alt="Upload" className="w-6 h-6" />
              </div>
              <p className="text-text-secondary text-sm">
                Drag and drop or click to upload
              </p>
            </div>
          )}
        </div>
        {errors.avatar && (
          <p className="text-error text-xs flex items-center gap-1.5 mt-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 4V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="11" r="0.5" fill="currentColor" />
            </svg>
            {errors.avatar}
          </p>
        )}
        {!errors.avatar && (
          <p className="text-text-secondary text-xs flex items-center gap-1.5 mt-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 8L7 10L11 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Upload your photo (JPG or PNG, max size: 500KB).
          </p>
        )}
      </div>

      {/* Full Name */}
      <div className="space-y-2">
        <label htmlFor="fullName" className="block text-sm font-medium text-text-primary">
          Full Name
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleInputChange}
          className={`w-full px-4 py-3 bg-input-bg border rounded-lg text-text-primary placeholder-text-secondary/50 focus:outline-none focus:ring-2 transition-all ${
            errors.fullName
              ? 'border-error focus:ring-error/50'
              : 'border-border-color focus:ring-primary/50 focus:border-primary'
          }`}
          placeholder="Enter your full name"
        />
        {errors.fullName && (
          <p className="text-error text-xs flex items-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 4V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="11" r="0.5" fill="currentColor" />
            </svg>
            {errors.fullName}
          </p>
        )}
      </div>

      {/* Email Address */}
      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-medium text-text-primary">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className={`w-full px-4 py-3 bg-input-bg border rounded-lg text-text-primary placeholder-text-secondary/50 focus:outline-none focus:ring-2 transition-all ${
            errors.email
              ? 'border-error focus:ring-error/50'
              : 'border-border-color focus:ring-primary/50 focus:border-primary'
          }`}
          placeholder="example@email.com"
        />
        {errors.email && (
          <p className="text-error text-xs flex items-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 4V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="11" r="0.5" fill="currentColor" />
            </svg>
            {errors.email}
          </p>
        )}
      </div>

      {/* GitHub Username */}
      <div className="space-y-2">
        <label htmlFor="githubUsername" className="block text-sm font-medium text-text-primary">
          GitHub Username
        </label>
        <input
          type="text"
          id="githubUsername"
          name="githubUsername"
          value={formData.githubUsername}
          onChange={handleInputChange}
          className={`w-full px-4 py-3 bg-input-bg border rounded-lg text-text-primary placeholder-text-secondary/50 focus:outline-none focus:ring-2 transition-all ${
            errors.githubUsername
              ? 'border-error focus:ring-error/50'
              : 'border-border-color focus:ring-primary/50 focus:border-primary'
          }`}
          placeholder="@yourusername"
        />
        {errors.githubUsername && (
          <p className="text-error text-xs flex items-center gap-1.5">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 4V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="8" cy="11" r="0.5" fill="currentColor" />
            </svg>
            {errors.githubUsername}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-4 bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-dark-bg"
      >
        Generate Ticket
      </button>
    </form>
  );
};

export default TicketForm;