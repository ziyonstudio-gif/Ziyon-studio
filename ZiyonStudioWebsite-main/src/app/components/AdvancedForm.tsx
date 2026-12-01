import { useState } from 'react';
import { motion } from 'motion/react';
import { useAnalytics } from './useAnalytics';
import { Check, AlertCircle, Loader2 } from 'lucide-react';

interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checkbox' | 'radio';
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: (value: any) => string | null;
}

interface AdvancedFormProps {
  fields: FormField[];
  onSubmit: (data: Record<string, any>) => Promise<void>;
  submitLabel?: string;
  formName?: string;
}

export function AdvancedForm({ 
  fields, 
  onSubmit, 
  submitLabel = 'Submit',
  formName = 'Contact Form'
}: AdvancedFormProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const { trackFormSubmit } = useAnalytics();

  const validateField = (field: FormField, value: any): string | null => {
    if (field.required && !value) {
      return `${field.label} is required`;
    }

    if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
      }
    }

    if (field.type === 'tel' && value) {
      const phoneRegex = /^[0-9+\-\s()]{10,}$/;
      if (!phoneRegex.test(value)) {
        return 'Please enter a valid phone number';
      }
    }

    if (field.validation) {
      return field.validation(value);
    }

    return null;
  };

  const handleChange = (field: FormField, value: any) => {
    setFormData(prev => ({ ...prev, [field.name]: value }));
    
    if (touched[field.name]) {
      const error = validateField(field, value);
      setErrors(prev => ({ ...prev, [field.name]: error || '' }));
    }
  };

  const handleBlur = (field: FormField) => {
    setTouched(prev => ({ ...prev, [field.name]: true }));
    const error = validateField(field, formData[field.name]);
    setErrors(prev => ({ ...prev, [field.name]: error || '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: Record<string, string> = {};
    let hasErrors = false;

    fields.forEach(field => {
      const error = validateField(field, formData[field.name]);
      if (error) {
        newErrors[field.name] = error;
        hasErrors = true;
      }
    });

    setErrors(newErrors);
    setTouched(Object.fromEntries(fields.map(f => [f.name, true])));

    if (hasErrors) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await onSubmit(formData);
      setSubmitStatus('success');
      trackFormSubmit(formName, { fields: Object.keys(formData) });
      
      // Reset form after 2 seconds
      setTimeout(() => {
        setFormData({});
        setTouched({});
        setSubmitStatus('idle');
      }, 2000);
    } catch (error) {
      setSubmitStatus('error');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (field: FormField) => {
    const hasError = touched[field.name] && errors[field.name];
    const value = formData[field.name] || '';

    const inputClasses = `w-full px-4 py-3 rounded-lg border-2 transition-all
      ${hasError 
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
        : 'border-gray-300 focus:border-teal-500 focus:ring-teal-500/20'
      }
      focus:outline-none focus:ring-4
      bg-white dark:bg-gray-800 text-gray-900 dark:text-white
    `;

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            id={field.name}
            name={field.name}
            value={value}
            onChange={(e) => handleChange(field, e.target.value)}
            onBlur={() => handleBlur(field)}
            placeholder={field.placeholder}
            required={field.required}
            rows={4}
            className={inputClasses}
            aria-invalid={hasError ? 'true' : 'false'}
            aria-describedby={hasError ? `${field.name}-error` : undefined}
          />
        );

      case 'select':
        return (
          <select
            id={field.name}
            name={field.name}
            value={value}
            onChange={(e) => handleChange(field, e.target.value)}
            onBlur={() => handleBlur(field)}
            required={field.required}
            className={inputClasses}
            aria-invalid={hasError ? 'true' : 'false'}
            aria-describedby={hasError ? `${field.name}-error` : undefined}
          >
            <option value="">Select {field.label}</option>
            {field.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              id={field.name}
              name={field.name}
              checked={value}
              onChange={(e) => handleChange(field, e.target.checked)}
              onBlur={() => handleBlur(field)}
              required={field.required}
              className="w-5 h-5 rounded border-2 border-gray-300 text-teal-500 focus:ring-2 focus:ring-teal-500/20"
              aria-invalid={hasError ? 'true' : 'false'}
              aria-describedby={hasError ? `${field.name}-error` : undefined}
            />
            <span className="text-gray-700 dark:text-gray-300">{field.label}</span>
          </label>
        );

      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map(option => (
              <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name={field.name}
                  value={option.value}
                  checked={value === option.value}
                  onChange={(e) => handleChange(field, e.target.value)}
                  onBlur={() => handleBlur(field)}
                  required={field.required}
                  className="w-5 h-5 border-2 border-gray-300 text-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  aria-invalid={hasError ? 'true' : 'false'}
                />
                <span className="text-gray-700 dark:text-gray-300">{option.label}</span>
              </label>
            ))}
          </div>
        );

      default:
        return (
          <input
            type={field.type}
            id={field.name}
            name={field.name}
            value={value}
            onChange={(e) => handleChange(field, e.target.value)}
            onBlur={() => handleBlur(field)}
            placeholder={field.placeholder}
            required={field.required}
            className={inputClasses}
            aria-invalid={hasError ? 'true' : 'false'}
            aria-describedby={hasError ? `${field.name}-error` : undefined}
          />
        );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {fields.map(field => (
        <motion.div
          key={field.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          {field.type !== 'checkbox' && (
            <label
              htmlFor={field.name}
              className="block text-sm font-semibold text-gray-900 dark:text-white"
            >
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
          )}
          
          {renderField(field)}
          
          {touched[field.name] && errors[field.name] && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center gap-2 text-red-500 text-sm"
              id={`${field.name}-error`}
              role="alert"
            >
              <AlertCircle className="w-4 h-4" />
              <span>{errors[field.name]}</span>
            </motion.div>
          )}
        </motion.div>
      ))}

      <motion.button
        type="submit"
        disabled={isSubmitting || submitStatus === 'success'}
        className={`w-full py-4 px-6 rounded-lg font-semibold text-white transition-all flex items-center justify-center gap-2
          ${submitStatus === 'success' 
            ? 'bg-green-500 hover:bg-green-600' 
            : submitStatus === 'error'
            ? 'bg-red-500 hover:bg-red-600'
            : 'bg-teal-500 hover:bg-teal-600'
          }
          disabled:opacity-50 disabled:cursor-not-allowed
          hover:shadow-lg hover:scale-105
        `}
        whileTap={{ scale: 0.95 }}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : submitStatus === 'success' ? (
          <>
            <Check className="w-5 h-5" />
            Success!
          </>
        ) : submitStatus === 'error' ? (
          <>
            <AlertCircle className="w-5 h-5" />
            Try Again
          </>
        ) : (
          submitLabel
        )}
      </motion.button>

      {submitStatus === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
        >
          <p className="text-green-800 dark:text-green-200 text-center font-medium">
            Thank you! Your form has been submitted successfully.
          </p>
        </motion.div>
      )}

      {submitStatus === 'error' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
        >
          <p className="text-red-800 dark:text-red-200 text-center font-medium">
            Oops! Something went wrong. Please try again.
          </p>
        </motion.div>
      )}
    </form>
  );
}
