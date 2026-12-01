import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, FileText, Calculator, Plus, Minus, X, Check, Star, Zap, Gift, Sparkles, Crown, Clock, Users, Award, Percent, TrendingUp, Heart, ChevronRight, ArrowRight, ArrowLeft, ChevronUp, ChevronsUp } from 'lucide-react';

import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';

// Service pricing data
const SERVICES = [
  {
    id: 'ux-research',
    name: 'UX Research',
    basePrice: 2500,
    description: 'User research, interviews, surveys, and analysis',
    duration: '2-3 weeks',
    deliverables: ['Research Report', 'User Personas', 'Journey Maps', 'Insights Document']
  },
  {
    id: 'ui-ux-design',
    name: 'UI/UX Design',
    basePrice: 4500,
    description: 'Complete interface design and user experience optimization',
    duration: '4-6 weeks',
    deliverables: ['Wireframes', 'Prototypes', 'Design System', 'UI Kit', 'Final Designs']
  },
  {
    id: 'brand-identity',
    name: 'Brand Identity',
    basePrice: 3500,
    description: 'Logo design, brand guidelines, and visual identity',
    duration: '3-4 weeks',
    deliverables: ['Logo Variations', 'Brand Guidelines', 'Color Palette', 'Typography Guide']
  },
  {
    id: 'web-design',
    name: 'Web Design',
    basePrice: 5500,
    description: 'Responsive website design and development',
    duration: '6-8 weeks',
    deliverables: ['Responsive Design', 'Frontend Code', 'CMS Integration', 'Performance Optimization']
  },
  {
    id: 'mobile-app-design',
    name: 'Mobile App Design',
    basePrice: 6500,
    description: 'iOS and Android app interface design',
    duration: '7-9 weeks',
    deliverables: ['App Wireframes', 'UI Designs', 'Interactive Prototypes', 'App Store Assets']
  },
  {
    id: 'digital-strategy',
    name: 'Digital Strategy',
    basePrice: 4000,
    description: 'Digital transformation and strategy consulting',
    duration: '3-5 weeks',
    deliverables: ['Strategy Document', 'Roadmap', 'Implementation Plan', 'KPI Framework']
  }
];

// Course modules data
const COURSE_MODULES = [
  {
    id: 'ui-fundamentals',
    name: 'UI Design Fundamentals',
    price: 12000,
    duration: '4 weeks',
    description: 'Learn the basics of user interface design',
    modules: ['Design Principles', 'Typography', 'Color Theory', 'Layout Design']
  },
  {
    id: 'ux-research-methods',
    name: 'UX Research Methods',
    price: 15000,
    duration: '6 weeks',
    description: 'Master user research techniques and methodologies',
    modules: ['User Interviews', 'Usability Testing', 'Surveys', 'Data Analysis']
  },
  {
    id: 'prototyping-tools',
    name: 'Prototyping & Tools',
    price: 18000,
    duration: '8 weeks',
    description: 'Advanced prototyping with industry-standard tools',
    modules: ['Figma Mastery', 'Sketch Techniques', 'Adobe XD', 'InVision']
  },
  {
    id: 'design-systems',
    name: 'Design Systems',
    price: 22000,
    duration: '10 weeks',
    description: 'Create and maintain scalable design systems',
    modules: ['Component Libraries', 'Design Tokens', 'Documentation', 'Implementation']
  },
  {
    id: 'mobile-design',
    name: 'Mobile Design Mastery',
    price: 20000,
    duration: '8 weeks',
    description: 'Specialized mobile app design training',
    modules: ['iOS Guidelines', 'Android Design', 'Responsive Design', 'App Store Optimization']
  },
  {
    id: 'advanced-ux',
    name: 'Advanced UX Strategy',
    price: 30000,
    duration: '12 weeks',
    description: 'Strategic UX thinking and business alignment',
    modules: ['Business Strategy', 'Product Management', 'User Psychology', 'Leadership Skills']
  }
];

// Discount options
const DISCOUNT_OPTIONS = [
  {
    id: 'first-time',
    name: 'First-Time Client',
    discount: 0.15,
    description: 'Welcome bonus for new clients',
    icon: Star,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200'
  },
  {
    id: 'student',
    name: 'Student Discount',
    discount: 0.20,
    description: 'Special pricing for students',
    icon: Award,
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200'
  },
  {
    id: 'startup',
    name: 'Startup Package',
    discount: 0.25,
    description: 'Support for early-stage startups',
    icon: Zap,
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200'
  },
  {
    id: 'bulk',
    name: 'Bulk Project',
    discount: 0.18,
    description: 'Multiple services bundled',
    icon: TrendingUp,
    color: 'text-green-500',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200'
  },
  {
    id: 'referral',
    name: 'Referral Bonus',
    discount: 0.12,
    description: 'Referred by existing client',
    icon: Users,
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200'
  },
  {
    id: 'early-bird',
    name: 'Early Bird Special',
    discount: 0.10,
    description: 'Book in advance and save',
    icon: Clock,
    color: 'text-pink-500',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200'
  }
];

// Project complexity multipliers
const COMPLEXITY_MULTIPLIERS = {
  simple: { multiplier: 0.8, label: 'Simple', description: 'Basic requirements, standard approach' },
  standard: { multiplier: 1.0, label: 'Standard', description: 'Typical project scope and complexity' },
  complex: { multiplier: 1.3, label: 'Complex', description: 'Advanced features, custom solutions' },
  enterprise: { multiplier: 1.6, label: 'Enterprise', description: 'Large scale, multiple integrations' }
};

// Timeline multipliers
const TIMELINE_MULTIPLIERS = {
  rush: { multiplier: 1.5, label: 'Rush (< 50% of standard time)', description: 'Expedited delivery with priority support' },
  tight: { multiplier: 1.2, label: 'Tight (50-75% of standard time)', description: 'Accelerated timeline with focused effort' },
  normal: { multiplier: 1.0, label: 'Normal (Standard timeline)', description: 'Recommended timeline for optimal quality' },
  extended: { multiplier: 0.9, label: 'Extended (125%+ of standard time)', description: 'Relaxed timeline with additional refinements' }
};

interface QuotationData {
  selectedServices: string[];
  selectedModules: string[];
  projectComplexity: keyof typeof COMPLEXITY_MULTIPLIERS;
  timeline: keyof typeof TIMELINE_MULTIPLIERS;
  clientInfo: {
    name: string;
    email: string;
    company: string;
    phone: string;
  };
  selectedDiscounts: string[];
}

interface QuotePageProps {
  onPageChange?: (page: string) => void;
}

export function QuotePage({ onPageChange }: QuotePageProps) {
  const [activeTab, setActiveTab] = useState('services');
  const [quotationData, setQuotationData] = useState<QuotationData>({
    selectedServices: [],
    selectedModules: [],
    projectComplexity: 'standard',
    timeline: 'normal',
    clientInfo: {
      name: '',
      email: '',
      company: '',
      phone: ''
    },
    selectedDiscounts: []
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  // Handle scroll events with progress tracking
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollAreaRef.current) {
        const element = scrollAreaRef.current;
        const scrollTop = element.scrollTop;
        const scrollHeight = element.scrollHeight - element.clientHeight;
        const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
        
        setScrollProgress(progress);
        setShowScrollTop(scrollTop > 200);
      }
    };

    const scrollElement = scrollAreaRef.current;
    if (scrollElement) {
      scrollElement.addEventListener('scroll', handleScroll, { passive: true });
      return () => scrollElement.removeEventListener('scroll', handleScroll);
    }
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  // Scroll to section function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element && scrollAreaRef.current) {
      const offsetTop = element.offsetTop - 100; // Account for fixed header
      scrollAreaRef.current.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  // Keyboard shortcuts for navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Only handle if not typing in input fields
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (event.key) {
        case '1':
          setActiveTab('services');
          scrollToSection('services-section');
          break;
        case '2':
          setActiveTab('courses');
          scrollToSection('courses-section');
          break;
        case '3':
          setActiveTab('discounts');
          scrollToSection('discounts-section');
          break;
        case '4':
          setActiveTab('details');
          scrollToSection('details-section');
          break;
        case 'Home':
          scrollToTop();
          break;
        case 'End':
          if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
              top: scrollAreaRef.current.scrollHeight,
              behavior: 'smooth'
            });
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  // Auto-scroll when tab changes
  useEffect(() => {
    const sectionMap = {
      'services': 'services-section',
      'courses': 'courses-section', 
      'discounts': 'discounts-section',
      'details': 'details-section'
    };
    
    const sectionId = sectionMap[activeTab as keyof typeof sectionMap];
    if (sectionId) {
      // Small delay to ensure content is rendered
      setTimeout(() => scrollToSection(sectionId), 100);
    }
  }, [activeTab]);

  // Calculate pricing
  const calculateTotal = () => {
    const servicesTotal = quotationData.selectedServices.reduce((total, serviceId) => {
      const service = SERVICES.find(s => s.id === serviceId);
      return total + (service?.basePrice || 0);
    }, 0);

    const modulesTotal = quotationData.selectedModules.reduce((total, moduleId) => {
      const module = COURSE_MODULES.find(m => m.id === moduleId);
      return total + (module?.price || 0);
    }, 0);

    const baseTotal = servicesTotal + modulesTotal;
    if (baseTotal === 0) return 0;

    // Apply complexity and timeline multipliers
    const complexity = COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity];
    const timeline = TIMELINE_MULTIPLIERS[quotationData.timeline];
    const multiplier = complexity.multiplier * timeline.multiplier;

    // Apply discount
    const discountAmount = calculateDiscountAmount(baseTotal * multiplier);
    
    return Math.round((baseTotal * multiplier) - discountAmount);
  };

  // Calculate discount amount
  const calculateDiscountAmount = (baseAmount: number) => {
    if (quotationData.selectedDiscounts.length === 0) return 0;
    
    // Use the highest discount if multiple are selected
    const maxDiscount = quotationData.selectedDiscounts.reduce((max, discountId) => {
      const discount = DISCOUNT_OPTIONS.find(d => d.id === discountId);
      return Math.max(max, discount?.discount || 0);
    }, 0);
    
    return baseAmount * maxDiscount;
  };

  // Get applied discount info
  const getAppliedDiscount = () => {
    if (quotationData.selectedDiscounts.length === 0) return null;
    
    const highestDiscountId = quotationData.selectedDiscounts.reduce((maxId, discountId) => {
      const currentDiscount = DISCOUNT_OPTIONS.find(d => d.id === discountId)?.discount || 0;
      const maxDiscount = DISCOUNT_OPTIONS.find(d => d.id === maxId)?.discount || 0;
      return currentDiscount > maxDiscount ? discountId : maxId;
    });
    
    return DISCOUNT_OPTIONS.find(d => d.id === highestDiscountId);
  };

  const grandTotal = calculateTotal();
  const appliedDiscount = getAppliedDiscount();

  // Handle service selection
  const toggleService = (serviceId: string) => {
    setQuotationData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(serviceId)
        ? prev.selectedServices.filter(id => id !== serviceId)
        : [...prev.selectedServices, serviceId]
    }));
  };

  // Handle module selection
  const toggleModule = (moduleId: string) => {
    setQuotationData(prev => ({
      ...prev,
      selectedModules: prev.selectedModules.includes(moduleId)
        ? prev.selectedModules.filter(id => id !== moduleId)
        : [...prev.selectedModules, moduleId]
    }));
  };

  // Handle discount selection
  const toggleDiscount = (discountId: string) => {
    setQuotationData(prev => ({
      ...prev,
      selectedDiscounts: prev.selectedDiscounts.includes(discountId)
        ? prev.selectedDiscounts.filter(id => id !== discountId)
        : [...prev.selectedDiscounts, discountId]
    }));
  };

  // Generate and download PDF quotation
  const generateQuotation = async () => {
    if (grandTotal === 0) {
      toast.error('Please select at least one service or course module');
      return;
    }

    if (!quotationData.clientInfo.name || !quotationData.clientInfo.email) {
      toast.error('Please fill in your name and email');
      return;
    }

    setIsGenerating(true);

    try {
      // Simulate PDF generation processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Create quotation content
      const selectedServices = SERVICES.filter(s => quotationData.selectedServices.includes(s.id));
      const selectedModules = COURSE_MODULES.filter(m => quotationData.selectedModules.includes(m.id));
      
      // Generate PDF content
      const pdfContent = generatePDFContent(selectedServices, selectedModules);
      
      // Create and download PDF
      downloadPDF(pdfContent);
      
      toast.success(
        `🎉 Professional quotation PDF generated & downloaded! Total: ₹${grandTotal.toLocaleString()} ${appliedDiscount ? `(${Math.round(appliedDiscount.discount * 100)}% discount applied - You saved ₹${Math.round(calculateDiscountAmount((quotationData.selectedServices.reduce((total, id) => total + (SERVICES.find(s => s.id === id)?.basePrice || 0), 0) + quotationData.selectedModules.reduce((total, id) => total + (COURSE_MODULES.find(m => m.id === id)?.price || 0), 0)) * COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].multiplier * TIMELINE_MULTIPLIERS[quotationData.timeline].multiplier)).toLocaleString()}!)` : ''}`,
        {
          duration: 6000,
          description: "Check your downloads folder for the professional PDF invoice. Ready to start your project? Contact us at +91 74182 29060!"
        }
      );

      // Reset form after successful generation
      setQuotationData({
        selectedServices: [],
        selectedModules: [],
        projectComplexity: 'standard',
        timeline: 'normal',
        clientInfo: {
          name: '',
          email: '',
          company: '',
          phone: ''
        },
        selectedDiscounts: []
      });

    } catch (error) {
      toast.error('Failed to generate quotation PDF. Please try again.');
      console.error('PDF generation error:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  // Generate PDF content
  const generatePDFContent = (selectedServices: any[], selectedModules: any[]) => {
    const currentDate = new Date().toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    return `
ZION STUDIO - DESIGN QUOTATION
Generated on: ${currentDate}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CLIENT INFORMATION:
Name: ${quotationData.clientInfo.name}
Email: ${quotationData.clientInfo.email}
Company: ${quotationData.clientInfo.company || 'N/A'}
Phone: ${quotationData.clientInfo.phone || 'N/A'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SELECTED SERVICES:
${selectedServices.length > 0 ? selectedServices.map(service => 
  `• ${service.name} - ₹${service.basePrice.toLocaleString()}\n  ${service.description}`
).join('\n\n') : 'No services selected'}

${selectedModules.length > 0 ? `
SELECTED COURSE MODULES:
${selectedModules.map(module => 
  `• ${module.name} - ₹${module.price.toLocaleString()}\n  Duration: ${module.duration}\n  ${module.description}`
).join('\n\n')}
` : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROJECT SPECIFICATIONS:
Complexity Level: ${COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].label}
Timeline: ${TIMELINE_MULTIPLIERS[quotationData.timeline].label}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PRICING BREAKDOWN:
Base Total: ₹${(quotationData.selectedServices.reduce((total, id) => total + (SERVICES.find(s => s.id === id)?.basePrice || 0), 0) + quotationData.selectedModules.reduce((total, id) => total + (COURSE_MODULES.find(m => m.id === id)?.price || 0), 0)).toLocaleString()}

Project Adjustments: ${Math.round(((COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].multiplier * TIMELINE_MULTIPLIERS[quotationData.timeline].multiplier) - 1) * 100)}%

${appliedDiscount ? `Discount Applied (${appliedDiscount.name}): -${Math.round(appliedDiscount.discount * 100)}%\nYou saved: ₹${Math.round(calculateDiscountAmount((quotationData.selectedServices.reduce((total, id) => total + (SERVICES.find(s => s.id === id)?.basePrice || 0), 0) + quotationData.selectedModules.reduce((total, id) => total + (COURSE_MODULES.find(m => m.id === id)?.price || 0), 0)) * COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].multiplier * TIMELINE_MULTIPLIERS[quotationData.timeline].multiplier)).toLocaleString()}!\n` : ''}

TOTAL AMOUNT: ₹${grandTotal.toLocaleString()}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PAYMENT TERMS & CONDITIONS:
• 50% advance payment required to commence work
• Remaining 50% upon project completion
• All prices are inclusive of taxes
• Timeline starts from advance payment confirmation
• 2 rounds of revisions included in the quoted price
• Additional revisions charged separately

DELIVERABLES INCLUDE:
• Complete project files in required formats
• Source files (when applicable)
• Project documentation
• 30 days post-delivery support

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTACT INFORMATION:
Ziyon Studio (formerly Ziyon Studio)
Founder & CEO: Loudes Infant Dionish
Phone: +91 74182 29060
Email: ziyonstudio@gmail.com
Website: www.zionstudio.design

This quotation is valid for 30 days from the date of generation.

Thank you for choosing Ziyon Studio for your design needs!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `;
  };

  // Enhanced Professional Business PDF generation function
  const downloadPDF = (content: string) => {
    try {
      // Import jsPDF dynamically for better performance
      import('jspdf').then(({ jsPDF }) => {
        const doc = new jsPDF('portrait', 'mm', 'a4');
        
        // Professional document setup
        const pageWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const margin = 25;
        const usableWidth = pageWidth - (margin * 2);
        let yPosition = margin;
        
        // Professional color palette (Ziyon Studio brand)
        const colors = {
          primary: '#000000',      // Pure Black
          accent: '#FFD700',       // Pure Gold
          secondary: '#DC2626',    // Red
          orange: '#D97706',       // Orange
          text: '#1F2937',         // Dark gray
          lightText: '#6B7280',    // Medium gray
          subtleText: '#9CA3AF',   // Light gray
          success: '#16A34A',      // Green
          white: '#FFFFFF',        // Pure white
          lightBg: '#F8FAFC',      // Very light gray
          border: '#E5E7EB'        // Border gray
        };
        
        // Helper function to format currency properly - FIXED
        const formatCurrency = (amount: number): string => {
          const numStr = Math.round(amount).toString();
          const formatted = numStr.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          return `₹${formatted}`;
        };
        
        // Helper function to check for page break
        const checkPageBreak = (requiredSpace: number = 20) => {
          if (yPosition + requiredSpace > pageHeight - 30) {
            doc.addPage();
            yPosition = margin;
            return true;
          }
          return false;
        };
        
        // Helper function to add styled text
        const addStyledText = (text: string, options: {
          fontSize?: number;
          fontStyle?: string;
          color?: string;
          align?: 'left' | 'center' | 'right';
          x?: number;
          maxWidth?: number;
        } = {}) => {
          const {
            fontSize = 10,
            fontStyle = 'normal',
            color = colors.text,
            align = 'left',
            x = margin,
            maxWidth = usableWidth
          } = options;
          
          doc.setFontSize(fontSize);
          doc.setFont('helvetica', fontStyle);
          doc.setTextColor(color);
          
          const lines = doc.splitTextToSize(text, maxWidth);
          const lineHeight = fontSize * 0.35;
          
          checkPageBreak(lines.length * lineHeight + 5);
          
          if (align === 'center') {
            doc.text(lines, pageWidth / 2, yPosition, { align: 'center' });
          } else if (align === 'right') {
            doc.text(lines, pageWidth - margin, yPosition, { align: 'right' });
          } else {
            doc.text(lines, x, yPosition);
          }
          
          yPosition += lines.length * lineHeight + 5;
        };
        
        // Helper function to add section divider
        const addSectionDivider = (color: string = colors.secondary, thickness: number = 0.5) => {
          checkPageBreak(15);
          doc.setDrawColor(color);
          doc.setLineWidth(thickness);
          doc.line(margin, yPosition, pageWidth - margin, yPosition);
          yPosition += 10;
        };
        
        // Professional table creation function
        const addProfessionalTable = (headers: string[], rows: any[][], options: {
          title?: string;
          columnWidths?: number[];
          columnAlignments?: ('left' | 'center' | 'right')[];
          headerColor?: string;
          showTotals?: boolean;
          currencyColumns?: number[];
        } = {}) => {
          const {
            title,
            columnWidths,
            columnAlignments = headers.map(() => 'left'),
            headerColor = colors.orange,
            showTotals = false,
            currencyColumns = []
          } = options;
          
          // Calculate optimal column widths
          const defaultWidths = headers.map(() => usableWidth / headers.length);
          const colWidths = columnWidths || defaultWidths;
          
          const tableHeight = (rows.length + 2) * 12; // Estimate height
          checkPageBreak(tableHeight);
          
          // Add table title if provided
          if (title) {
            doc.setTextColor(colors.orange);
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.text(title, margin, yPosition);
            yPosition += 8;
          }
          
          // Draw table border
          doc.setDrawColor(colors.border);
          doc.setLineWidth(0.8);
          doc.rect(margin, yPosition, usableWidth, (rows.length + 1) * 12);
          
          // Table header
          doc.setFillColor(headerColor);
          doc.rect(margin + 0.5, yPosition + 0.5, usableWidth - 1, 11, 'F');
          
          doc.setTextColor(colors.white);
          doc.setFontSize(10);
          doc.setFont('helvetica', 'bold');
          
          let currentX = margin;
          headers.forEach((header, index) => {
            const colWidth = colWidths[index];
            const alignment = columnAlignments[index];
            const textX = currentX + (alignment === 'center' ? colWidth / 2 : alignment === 'right' ? colWidth - 5 : 5);
            
            doc.text(header.toUpperCase(), textX, yPosition + 7, { align: alignment });
            
            // Add vertical separator
            if (index < headers.length - 1) {
              doc.setDrawColor(colors.white);
              doc.setLineWidth(0.3);
              doc.line(currentX + colWidth, yPosition + 0.5, currentX + colWidth, yPosition + 11.5);
            }
            
            currentX += colWidth;
          });
          
          yPosition += 12;
          
          // Table rows
          doc.setTextColor(colors.text);
          doc.setFont('helvetica', 'normal');
          
          rows.forEach((row, rowIndex) => {
            // Alternating row background
            if (rowIndex % 2 === 1) {
              doc.setFillColor(colors.lightBg);
              doc.rect(margin + 0.5, yPosition + 0.5, usableWidth - 1, 11, 'F');
            }
            
            // Row separator
            doc.setDrawColor(colors.border);
            doc.setLineWidth(0.2);
            doc.line(margin, yPosition, margin + usableWidth, yPosition);
            
            let currentX = margin;
            row.forEach((cell, cellIndex) => {
              const colWidth = colWidths[cellIndex];
              const alignment = columnAlignments[cellIndex];
              let cellText = String(cell);
              
              // Format currency columns
              if (currencyColumns.includes(cellIndex) && typeof cell === 'number') {
                cellText = formatCurrency(cell);
                doc.setFont('helvetica', 'bold');
              } else if (currencyColumns.includes(cellIndex) && typeof cell === 'string' && cell.includes('₹')) {
                doc.setFont('helvetica', 'bold');
              } else {
                doc.setFont('helvetica', 'normal');
              }
              
              const textX = currentX + (alignment === 'center' ? colWidth / 2 : alignment === 'right' ? colWidth - 5 : 5);
              
              // Handle text wrapping
              const maxWidth = colWidth - 10;
              const wrappedText = doc.splitTextToSize(cellText, maxWidth);
              const displayText = wrappedText.length > 1 ? wrappedText[0] + '...' : cellText;
              
              doc.text(displayText, textX, yPosition + 7, { align: alignment });
              
              // Add vertical separator
              if (cellIndex < row.length - 1) {
                doc.setDrawColor(colors.border);
                doc.setLineWidth(0.2);
                doc.line(currentX + colWidth, yPosition, currentX + colWidth, yPosition + 12);
              }
              
              currentX += colWidth;
            });
            
            yPosition += 12;
          });
          
          yPosition += 8;
        };
        
        // ===== PROFESSIONAL DOCUMENT HEADER =====
        // Top header band
        doc.setFillColor(colors.primary);
        doc.rect(0, 0, pageWidth, 40, 'F');
        
        // Company logo area
        doc.setFillColor(colors.accent);
        doc.rect(margin, 8, 45, 24, 'F');
        
        // Company name in logo area
        doc.setTextColor(colors.primary);
        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text('ZION', margin + 22.5, 22, { align: 'center' });
        
        // Studio text
        doc.setTextColor(colors.white);
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.text('STUDIO', margin + 50, 22);
        
        // Tagline
        doc.setTextColor(colors.accent);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.text('PROFESSIONAL DESIGN & DEVELOPMENT SOLUTIONS', margin + 50, 28);
        
        // Document metadata (top right)
        const currentDate = new Date();
        const quoteNumber = `ZS-QT-${currentDate.getFullYear()}${String(currentDate.getMonth() + 1).padStart(2, '0')}${String(currentDate.getDate()).padStart(2, '0')}-${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}`;
        
        doc.setTextColor(colors.white);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        doc.text('QUOTATION', pageWidth - margin, 15, { align: 'right' });
        
        doc.setFont('helvetica', 'normal');
        doc.text(`Quote No: ${quoteNumber}`, pageWidth - margin, 21, { align: 'right' });
        doc.text(`Date: ${currentDate.toLocaleDateString('en-GB')}`, pageWidth - margin, 26, { align: 'right' });
        doc.text(`Valid Until: ${new Date(currentDate.getTime() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB')}`, pageWidth - margin, 31, { align: 'right' });
        
        yPosition = 55;
        
        // ===== DOCUMENT TITLE SECTION =====
        doc.setTextColor(colors.orange);
        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        doc.text('PROFESSIONAL DESIGN QUOTATION', pageWidth / 2, yPosition, { align: 'center' });
        
        // Decorative line under title
        yPosition += 8;
        doc.setDrawColor(colors.accent);
        doc.setLineWidth(1.5);
        doc.line(pageWidth / 2 - 60, yPosition, pageWidth / 2 + 60, yPosition);
        
        yPosition += 15;
        
        // ===== CLIENT INFORMATION SECTION =====
        // Section header
        doc.setFillColor(colors.lightBg);
        doc.rect(margin, yPosition, usableWidth, 12, 'F');
        doc.setDrawColor(colors.border);
        doc.setLineWidth(0.5);
        doc.rect(margin, yPosition, usableWidth, 12);
        
        doc.setTextColor(colors.orange);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text('CLIENT INFORMATION', margin + 8, yPosition + 8);
        
        yPosition += 20;
        
        // Client details in a structured layout
        const clientDetails = [
          { label: 'Client Name', value: quotationData.clientInfo.name },
          { label: 'Email Address', value: quotationData.clientInfo.email },
          ...(quotationData.clientInfo.company ? [{ label: 'Company', value: quotationData.clientInfo.company }] : []),
          ...(quotationData.clientInfo.phone ? [{ label: 'Phone Number', value: quotationData.clientInfo.phone }] : [])
        ];
        
        // Two-column layout for client info
        const leftColumnX = margin + 8;
        const rightColumnX = margin + usableWidth / 2 + 8;
        const startY = yPosition;
        
        clientDetails.forEach((detail, index) => {
          const isLeftColumn = index % 2 === 0;
          const currentX = isLeftColumn ? leftColumnX : rightColumnX;
          const currentY = startY + Math.floor(index / 2) * 14;
          
          // Label
          doc.setTextColor(colors.lightText);
          doc.setFontSize(9);
          doc.setFont('helvetica', 'bold');
          doc.text(detail.label.toUpperCase(), currentX, currentY);
          
          // Value
          doc.setTextColor(colors.text);
          doc.setFontSize(11);
          doc.setFont('helvetica', 'normal');
          doc.text(detail.value, currentX, currentY + 6);
        });
        
        yPosition = startY + Math.ceil(clientDetails.length / 2) * 14 + 10;
        addSectionDivider();
        
        // ===== SERVICES SECTION =====
        if (quotationData.selectedServices.length > 0) {
          const serviceRows = quotationData.selectedServices.map(serviceId => {
            const service = SERVICES.find(s => s.id === serviceId);
            return service ? [
              service.name,
              service.description.length > 70 ? service.description.substring(0, 67) + '...' : service.description,
              formatCurrency(service.basePrice)
            ] : null;
          }).filter(Boolean);
          
          addProfessionalTable(
            ['Service', 'Description', 'Price'],
            serviceRows,
            {
              title: 'DESIGN SERVICES',
              columnWidths: [usableWidth * 0.25, usableWidth * 0.55, usableWidth * 0.2],
              columnAlignments: ['left', 'left', 'right'],
              headerColor: colors.orange,
              currencyColumns: []
            }
          );
        }
        
        // ===== EDUCATION MODULES SECTION =====
        if (quotationData.selectedModules.length > 0) {
          const moduleRows = quotationData.selectedModules.map(moduleId => {
            const module = COURSE_MODULES.find(m => m.id === moduleId);
            return module ? [
              module.name,
              module.duration,
              formatCurrency(module.price)
            ] : null;
          }).filter(Boolean);
          
          addProfessionalTable(
            ['Course Module', 'Duration', 'Price'],
            moduleRows,
            {
              title: 'EDUCATION MODULES',
              columnWidths: [usableWidth * 0.5, usableWidth * 0.25, usableWidth * 0.25],
              columnAlignments: ['left', 'center', 'right'],
              headerColor: '#2563EB',
              currencyColumns: []
            }
          );
        }
        
        // PROJECT SPECIFICATIONS
        addStyledText('PROJECT SPECIFICATIONS', {
          fontSize: 14,
          fontStyle: 'bold',
          color: colors.secondary
        });
        
        doc.setFillColor('#FEF3C7');
        doc.rect(margin, yPosition, usableWidth, 20, 'F');
        
        yPosition += 5;
        addStyledText(`Complexity Level: ${COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].label}`, {
          fontSize: 11,
          fontStyle: 'bold'
        });
        addStyledText(`Project Timeline: ${TIMELINE_MULTIPLIERS[quotationData.timeline].label}`, {
          fontSize: 11,
          fontStyle: 'bold'
        });
        
        yPosition += 5;
        addSectionDivider();
        
        // PRICING BREAKDOWN
        addStyledText('DETAILED PRICING BREAKDOWN', {
          fontSize: 14,
          fontStyle: 'bold',
          color: colors.secondary
        });
        
        const baseTotal = quotationData.selectedServices.reduce((total, id) => total + (SERVICES.find(s => s.id === id)?.basePrice || 0), 0) + 
                         quotationData.selectedModules.reduce((total, id) => total + (COURSE_MODULES.find(m => m.id === id)?.price || 0), 0);
        
        const adjustmentMultiplier = COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].multiplier * TIMELINE_MULTIPLIERS[quotationData.timeline].multiplier;
        const adjustedTotal = baseTotal * adjustmentMultiplier;
        const finalTotal = appliedDiscount ? adjustedTotal * (1 - appliedDiscount.discount) : adjustedTotal;
        
        const pricingRows = [
          ['Base Services & Modules Total', formatCurrency(baseTotal), ''],
          ...(adjustmentMultiplier !== 1 ? [
            [`Project Adjustments (${Math.round((adjustmentMultiplier - 1) * 100)}%)`, 
             formatCurrency(Math.round(baseTotal * (adjustmentMultiplier - 1))), 
             formatCurrency(adjustedTotal)]
          ] : []),
          ...(appliedDiscount ? [
            [`Discount Applied - ${appliedDiscount.name} (${Math.round(appliedDiscount.discount * 100)}%)`, 
             `-${formatCurrency(Math.round(adjustedTotal * appliedDiscount.discount))}`, 
             '']
          ] : [])
        ];
        
        addProfessionalTable(
          ['Description', 'Amount', 'Subtotal'],
          pricingRows,
          {
            title: 'PRICING BREAKDOWN',
            columnWidths: [usableWidth * 0.5, usableWidth * 0.25, usableWidth * 0.25],
            columnAlignments: ['left', 'right', 'right'],
            headerColor: colors.orange,
            currencyColumns: []
          }
        );
        
        // TOTAL AMOUNT - HIGHLIGHTED WITH PROFESSIONAL STYLING
        checkPageBreak(30);
        
        // Create gradient-like effect with multiple rectangles
        doc.setFillColor('#DC2626');
        doc.rect(margin, yPosition, usableWidth, 18, 'F');
        
        doc.setFillColor('#EF4444');
        doc.rect(margin, yPosition, usableWidth, 2, 'F');
        
        // Add subtle border
        doc.setDrawColor('#FFFFFF');
        doc.setLineWidth(1);
        doc.rect(margin, yPosition, usableWidth, 18);
        
        // Total amount text with better positioning
        doc.setTextColor(colors.white);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('TOTAL AMOUNT:', margin + 8, yPosition + 12);
        
        // Total amount value with enhanced styling
        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        const totalText = formatCurrency(grandTotal);
        doc.text(totalText, pageWidth - margin - 8, yPosition + 12, { align: 'right' });
        
        yPosition += 25;
        
        if (appliedDiscount) {
          addStyledText(`🎉 Congratulations! You saved ${formatCurrency(Math.round(adjustedTotal * appliedDiscount.discount))} with the ${appliedDiscount.name}!`, {
            fontSize: 11,
            fontStyle: 'bold',
            color: colors.success,
            align: 'center'
          });
        }
        
        addSectionDivider();
        
        // PAYMENT TERMS & CONDITIONS
        addStyledText('PAYMENT TERMS & CONDITIONS', {
          fontSize: 14,
          fontStyle: 'bold',
          color: colors.secondary
        });
        
        const paymentTerms = [
          '🔸 50% advance payment required to initiate project work',
          '🔸 Remaining 50% payable upon project completion and delivery',
          '🔸 All quoted prices are inclusive of applicable taxes',
          '🔸 Project timeline commences from advance payment confirmation',
          '🔸 Two (2) rounds of revisions included in quoted price',
          '🔸 Additional revisions will be charged at ₹2,000 per round',
          '🔸 Cancellation after work commencement: No refund of advance payment',
          '🔸 Payment methods: Bank transfer, UPI, or online payment'
        ];
        
        paymentTerms.forEach(term => {
          addStyledText(term, { fontSize: 10 });
        });
        
        yPosition += 5;
        addSectionDivider();
        
        // DELIVERABLES & SCOPE
        addStyledText('PROJECT DELIVERABLES & SCOPE', {
          fontSize: 14,
          fontStyle: 'bold',
          color: colors.secondary
        });
        
        const deliverables = [
          '✅ Complete project files in industry-standard formats',
          '✅ Editable source files (AI, PSD, Figma, etc.)',
          '✅ High-resolution exports for print and digital use',
          '✅ Comprehensive brand guidelines (if applicable)',
          '✅ Project documentation and style guide',
          '✅ 30 days complimentary post-delivery support',
          '✅ One training session for file usage (if required)',
          '✅ Copyright transfer upon full payment completion'
        ];
        
        deliverables.forEach(item => {
          addStyledText(item, { fontSize: 10 });
        });
        
        // CONTACT INFORMATION FOOTER
        checkPageBreak(40);
        yPosition += 10;
        
        doc.setFillColor('#1F2937');
        doc.rect(margin, yPosition, usableWidth, 35, 'F');
        
        yPosition += 8;
        
        doc.setTextColor(colors.accent);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('ZION STUDIO', margin + 5, yPosition);
        
        doc.setTextColor(colors.white);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        yPosition += 5;
        
        const contactInfo = [
          'Founder & CEO: Loudes Infant Dionish',
          'Phone: +91 74182 29060',
          'Email: ziyonstudio@gmail.com',
          'Website: www.zionstudio.design',
          'Address: Professional Design Studio, India'
        ];
        
        contactInfo.forEach(info => {
          doc.text(info, margin + 5, yPosition);
          yPosition += 3.5;
        });
        
        // FOOTER NOTE
        yPosition = pageHeight - 20;
        addStyledText('This quotation is valid for 30 days from the date of generation. Thank you for choosing Ziyon Studio!', {
          fontSize: 8,
          color: colors.lightText,
          align: 'center'
        });
        
        addStyledText('ZION STUDIO - WHERE CREATIVITY MEETS INNOVATION', {
          fontSize: 8,
          fontStyle: 'bold',
          color: colors.secondary,
          align: 'center'
        });
        
        // WATERMARK
        doc.setTextColor('#F3F4F6');
        doc.setFontSize(60);
        doc.setFont('helvetica', 'bold');
        doc.text('ZION', pageWidth / 2, pageHeight / 2, { 
          align: 'center',
          angle: 45,
          renderingMode: 'stroke'
        });
        
        // Save the PDF
        const fileName = `Ziyon_Studio_Quote_${quoteNumber}_${quotationData.clientInfo.name.replace(/\s+/g, '_')}.pdf`;
        doc.save(fileName);
        
      }).catch(error => {
        console.error('PDF generation error:', error);
        // Fallback: Create text file
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = window.URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `Ziyon_Studio_Quotation_${quotationData.clientInfo.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        window.URL.revokeObjectURL(url);
        
        toast.info('PDF generation failed, downloaded as text file instead.');
      });
      
    } catch (error) {
      console.error('Download error:', error);
      // Final fallback: Copy to clipboard
      try {
        navigator.clipboard.writeText(content);
        toast.info('Quotation copied to clipboard! You can paste it into any document editor.');
      } catch (clipboardError) {
        toast.error('Unable to download or copy quotation. Please try again.');
      }
    }
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-gradient-to-br from-white via-amber-50/30 to-red-50/20 text-gray-900 relative overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Primary Orbs */}
        <motion.div
          className="absolute -top-10 -right-10 sm:-top-20 sm:-right-20 w-32 h-32 sm:w-60 sm:h-60 bg-gradient-to-r from-amber-400/20 to-red-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.7, 0.3],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-10 -left-10 sm:-bottom-20 sm:-left-20 w-24 h-24 sm:w-48 sm:h-48 bg-gradient-to-r from-purple-400/20 to-blue-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.8, 0.4],
            x: [0, -20, 0],
            y: [0, 15, 0],
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        
        {/* Enhanced Floating Sparkles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-amber-400 to-red-400 rounded-full"
            style={{
              left: `${10 + (i * 8) % 80}%`,
              top: `${15 + (i * 6) % 70}%`,
            }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.3, 1, 0.3],
              scale: [0.5, 1.2, 0.5],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 4 + i * 0.2,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Back Button */}
      <motion.div
        className="fixed top-24 left-4 sm:left-6 z-50"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Button
          onClick={() => onPageChange?.('home')}
          variant="outline"
          size="sm"
          className="bg-white/10 backdrop-blur-sm border-white/20 text-gray-700 hover:bg-white/20 hover:text-gray-900 transition-all duration-300 shadow-lg"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          <span className="hidden sm:inline">Back to Home</span>
          <span className="sm:hidden">Back</span>
        </Button>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-amber-600 via-red-500 to-purple-600 bg-clip-text text-transparent flex items-center justify-center gap-3 mb-4">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Calculator className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-amber-600" />
              </motion.div>
              <span className="text-center">Get Your Custom Quotation</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 text-purple-500" />
              </motion.div>
            </h1>
            
            <p className="text-gray-700 text-base sm:text-lg lg:text-xl leading-relaxed max-w-4xl mx-auto mb-6">
              🎨 Design your perfect project package with our intelligent quotation system. 
              Select multiple services, apply exclusive discounts, and download your professional invoice-style PDF quotation!
            </p>
            
            {/* Trust Indicators */}
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-6 max-w-5xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex items-center gap-3 bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl border-2 border-green-200 shadow-lg">
                <Star className="h-6 w-6 sm:h-7 sm:w-7 fill-yellow-400 text-yellow-400 animate-pulse flex-shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-sm sm:text-base text-green-800 truncate">500+ Happy Clients</div>
                  <div className="text-xs sm:text-sm text-green-600">Trusted Since 2020</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl border-2 border-blue-200 shadow-lg">
                <Check className="h-6 w-6 sm:h-7 sm:w-7 text-blue-600 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-sm sm:text-base text-blue-800 truncate">Free Consultation</div>
                  <div className="text-xs sm:text-sm text-blue-600">No Hidden Costs</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-xl border-2 border-purple-200 shadow-lg">
                <Zap className="h-6 w-6 sm:h-7 sm:w-7 text-purple-600 animate-bounce flex-shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-sm sm:text-base text-purple-800 truncate">24hr Response</div>
                  <div className="text-xs sm:text-sm text-purple-600">Lightning Fast</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/50 overflow-hidden"
          >
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              {/* Enhanced Tab Navigation */}
              <div className="p-4 sm:p-6 border-b border-gray-200/50">
                <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 bg-gradient-to-r from-amber-100 to-red-100 border-2 border-amber-200 p-1 sm:p-2 rounded-xl shadow-lg h-auto">
                  <TabsTrigger 
                    value="services" 
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-red-500 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 py-2 sm:py-3 px-2 sm:px-4"
                  >
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Crown className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                      <span className="font-semibold text-xs sm:text-sm lg:text-base truncate">Services</span>
                      {quotationData.selectedServices.length > 0 && (
                        <Badge variant="secondary" className="ml-1 h-4 w-4 sm:h-5 sm:w-5 p-0 text-xs animate-pulse flex-shrink-0">
                          {quotationData.selectedServices.length}
                        </Badge>
                      )}
                    </div>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="courses" 
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 py-2 sm:py-3 px-2 sm:px-4"
                  >
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Award className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                      <span className="font-semibold text-xs sm:text-sm lg:text-base truncate">Courses</span>
                      {quotationData.selectedModules.length > 0 && (
                        <Badge variant="secondary" className="ml-1 h-4 w-4 sm:h-5 sm:w-5 p-0 text-xs animate-pulse flex-shrink-0">
                          {quotationData.selectedModules.length}
                        </Badge>
                      )}
                    </div>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="discounts" 
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 py-2 sm:py-3 px-2 sm:px-4"
                  >
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Gift className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                      <span className="font-semibold text-xs sm:text-sm lg:text-base truncate">Discounts</span>
                      {quotationData.selectedDiscounts.length > 0 && (
                        <Badge variant="secondary" className="ml-1 h-4 w-4 sm:h-5 sm:w-5 p-0 text-xs animate-bounce flex-shrink-0">
                          {quotationData.selectedDiscounts.length}
                        </Badge>
                      )}
                    </div>
                  </TabsTrigger>
                  <TabsTrigger 
                    value="details" 
                    className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-500 data-[state=active]:text-white data-[state=active]:shadow-lg rounded-lg transition-all duration-300 py-2 sm:py-3 px-2 sm:px-4"
                  >
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Calculator className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                      <span className="font-semibold text-xs sm:text-sm lg:text-base truncate">Quote</span>
                      {grandTotal > 0 && (
                        <Badge variant="default" className="ml-1 text-xs bg-gradient-to-r from-amber-500 to-red-500 animate-pulse px-1 sm:px-2 py-1 flex-shrink-0">
                          ₹{Math.round(grandTotal/1000)}K
                        </Badge>
                      )}
                    </div>
                  </TabsTrigger>
                </TabsList>
              </div>

              {/* Enhanced Scrollable Content Area */}
              <div className="relative">
                <div 
                  ref={scrollAreaRef}
                  className="quote-scroll-container max-h-[calc(100vh-280px)] p-4 sm:p-6 scroll-smooth overflow-y-auto"
                  style={{
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#D97706 transparent'
                  }}
                >
                  <div className="pb-6 space-y-8">
                    {/* Services Tab */}
                    <TabsContent value="services" className="mt-0" id="services-section">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="mb-6">
                          <div className="flex items-center justify-between gap-4 mb-4">
                            <div>
                              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                                <Crown className="h-6 w-6 sm:h-7 sm:w-7 text-amber-600" />
                                Design Services
                              </h3>
                              <p className="text-sm sm:text-base text-gray-600">
                                Select the design services you need for your project. Each service includes detailed deliverables and expert consultation.
                              </p>
                            </div>
                            
                            {/* Quick Action Buttons */}
                            <div className="flex gap-2 flex-shrink-0">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setQuotationData(prev => ({ 
                                  ...prev, 
                                  selectedServices: SERVICES.map(s => s.id) 
                                }))}
                                className="text-xs bg-amber-50 border-amber-300 text-amber-700 hover:bg-amber-100 transition-all duration-300"
                              >
                                <Plus className="h-3 w-3 mr-1" />
                                Select All
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setQuotationData(prev => ({ 
                                  ...prev, 
                                  selectedServices: [] 
                                }))}
                                className="text-xs bg-gray-50 border-gray-300 text-gray-600 hover:bg-gray-100 transition-all duration-300"
                              >
                                <X className="h-3 w-3 mr-1" />
                                Clear All
                              </Button>
                            </div>
                          </div>
                        </div>
                    
                    <div className="grid gap-4 sm:gap-6">
                      {SERVICES.map((service, index) => (
                        <motion.div
                          key={service.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <Card 
                            className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                              quotationData.selectedServices.includes(service.id)
                                ? 'ring-2 ring-amber-500 bg-gradient-to-r from-amber-50 to-red-50 shadow-amber-200'
                                : 'hover:shadow-gray-200 bg-white/70 backdrop-blur-sm'
                            }`}
                            onClick={() => toggleService(service.id)}
                          >
                            <CardHeader className="pb-3">
                              <div className="flex items-start gap-3">
                                <Checkbox
                                  checked={quotationData.selectedServices.includes(service.id)}
                                  onChange={() => toggleService(service.id)}
                                  className="mt-1 flex-shrink-0"
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2 mb-2">
                                    <CardTitle className="text-base sm:text-lg text-gray-800 truncate">
                                      {service.name}
                                    </CardTitle>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                      <Badge variant="outline" className="text-amber-700 border-amber-300 bg-amber-50 px-2 py-1 text-sm font-bold">
                                        ₹{service.basePrice.toLocaleString()}
                                      </Badge>
                                    </div>
                                  </div>
                                  <CardDescription className="text-sm text-gray-600 mb-3">
                                    {service.description}
                                  </CardDescription>
                                  
                                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-xs text-gray-500">
                                    <div className="flex items-center gap-1">
                                      <Clock className="h-4 w-4" />
                                      <span>{service.duration}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <FileText className="h-4 w-4" />
                                      <span>{service.deliverables.length} deliverables</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardHeader>
                            
                            {quotationData.selectedServices.includes(service.id) && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <CardContent className="pt-0">
                                  <div className="bg-gradient-to-r from-amber-50 to-red-50 p-4 rounded-lg border border-amber-200">
                                    <h4 className="font-semibold text-sm sm:text-base text-gray-800 mb-2 flex items-center gap-2">
                                      <Gift className="h-4 w-4 text-amber-600" />
                                      What's Included:
                                    </h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                      {service.deliverables.map((deliverable, idx) => (
                                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                                          <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                                          <span>{deliverable}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </CardContent>
                              </motion.div>
                            )}
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* Popular Packages Section */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      className="mt-8"
                    >
                      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-purple-600" />
                            Popular Service Packages
                          </CardTitle>
                          <CardDescription>
                            Quick-select our most popular service combinations and save time!
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            <Button
                              variant="outline"
                              onClick={() => setQuotationData(prev => ({ 
                                ...prev, 
                                selectedServices: ['ui-ux-design', 'brand-identity', 'web-design'] 
                              }))}
                              className="h-auto p-4 flex flex-col gap-2 bg-white/70 hover:bg-purple-50 border-purple-200 transition-all duration-300"
                            >
                              <div className="font-semibold text-purple-700">🚀 Startup Package</div>
                              <div className="text-xs text-gray-600">UI/UX + Brand + Website</div>
                              <div className="text-sm font-bold text-purple-600">₹13,500</div>
                            </Button>
                            
                            <Button
                              variant="outline"
                              onClick={() => setQuotationData(prev => ({ 
                                ...prev, 
                                selectedServices: ['ui-ux-design', 'mobile-app-design'] 
                              }))}
                              className="h-auto p-4 flex flex-col gap-2 bg-white/70 hover:bg-blue-50 border-blue-200 transition-all duration-300"
                            >
                              <div className="font-semibold text-blue-700">📱 App Bundle</div>
                              <div className="text-xs text-gray-600">UI/UX + Mobile App</div>
                              <div className="text-sm font-bold text-blue-600">₹11,000</div>
                            </Button>
                            
                            <Button
                              variant="outline"
                              onClick={() => setQuotationData(prev => ({ 
                                ...prev, 
                                selectedServices: ['ux-research', 'ui-ux-design', 'digital-strategy'] 
                              }))}
                              className="h-auto p-4 flex flex-col gap-2 bg-white/70 hover:bg-emerald-50 border-emerald-200 transition-all duration-300"
                            >
                              <div className="font-semibold text-emerald-700">💼 Enterprise</div>
                              <div className="text-xs text-gray-600">Research + Design + Strategy</div>
                              <div className="text-sm font-bold text-emerald-600">₹11,000</div>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                </TabsContent>

                    {/* Courses Tab */}
                    <TabsContent value="courses" className="mt-0" id="courses-section">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="mb-6">
                          <div className="flex items-center justify-between gap-4 mb-4">
                            <div>
                              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                                <Award className="h-6 w-6 sm:h-7 sm:w-7 text-blue-600" />
                                Course Modules
                              </h3>
                              <p className="text-sm sm:text-base text-gray-600">
                                Invest in your skills with our comprehensive design education programs. Each module is carefully crafted by industry experts.
                              </p>
                            </div>
                            
                            {/* Quick Action Buttons */}
                            <div className="flex gap-2 flex-shrink-0">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setQuotationData(prev => ({ 
                                  ...prev, 
                                  selectedModules: COURSE_MODULES.map(m => m.id) 
                                }))}
                                className="text-xs bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100 transition-all duration-300"
                              >
                                <Plus className="h-3 w-3 mr-1" />
                                Select All
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setQuotationData(prev => ({ 
                                  ...prev, 
                                  selectedModules: [] 
                                }))}
                                className="text-xs bg-gray-50 border-gray-300 text-gray-600 hover:bg-gray-100 transition-all duration-300"
                              >
                                <X className="h-3 w-3 mr-1" />
                                Clear All
                              </Button>
                            </div>
                          </div>
                        </div>
                    
                    <div className="grid gap-4 sm:gap-6">
                      {COURSE_MODULES.map((module, index) => (
                        <motion.div
                          key={module.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <Card 
                            className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                              quotationData.selectedModules.includes(module.id)
                                ? 'ring-2 ring-blue-500 bg-gradient-to-r from-blue-50 to-purple-50 shadow-blue-200'
                                : 'hover:shadow-gray-200 bg-white/70 backdrop-blur-sm'
                            }`}
                            onClick={() => toggleModule(module.id)}
                          >
                            <CardHeader className="pb-3">
                              <div className="flex items-start gap-3">
                                <Checkbox
                                  checked={quotationData.selectedModules.includes(module.id)}
                                  onChange={() => toggleModule(module.id)}
                                  className="mt-1 flex-shrink-0"
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2 mb-2">
                                    <CardTitle className="text-base sm:text-lg text-gray-800 truncate">
                                      {module.name}
                                    </CardTitle>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                      <Badge variant="outline" className="text-blue-700 border-blue-300 bg-blue-50 px-2 py-1 text-sm font-bold">
                                        ₹{module.price.toLocaleString()}
                                      </Badge>
                                    </div>
                                  </div>
                                  <CardDescription className="text-sm text-gray-600 mb-3">
                                    {module.description}
                                  </CardDescription>
                                  
                                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-xs text-gray-500">
                                    <div className="flex items-center gap-1">
                                      <Clock className="h-4 w-4" />
                                      <span>{module.duration}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Users className="h-4 w-4" />
                                      <span>{module.modules.length} modules</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </CardHeader>
                            
                            {quotationData.selectedModules.includes(module.id) && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <CardContent className="pt-0">
                                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
                                    <h4 className="font-semibold text-sm sm:text-base text-gray-800 mb-2 flex items-center gap-2">
                                      <Award className="h-4 w-4 text-blue-600" />
                                      Learning Modules:
                                    </h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                      {module.modules.map((learningModule, idx) => (
                                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                                          <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                                          <span>{learningModule}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </CardContent>
                              </motion.div>
                            )}
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </TabsContent>

                    {/* Discounts Tab */}
                    <TabsContent value="discounts" className="mt-0" id="discounts-section">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="mb-6">
                          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                            <Gift className="h-6 w-6 sm:h-7 sm:w-7 text-green-600" />
                            Available Discounts
                          </h3>
                      <p className="text-sm sm:text-base text-gray-600">
                        Check if you qualify for any of our special discounts. Multiple discounts? We'll automatically apply the highest one!
                      </p>
                    </div>
                    
                    <div className="grid gap-4">
                      {DISCOUNT_OPTIONS.map((discount, index) => {
                        const Icon = discount.icon;
                        return (
                          <motion.div
                            key={discount.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                          >
                            <Card 
                              className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                                quotationData.selectedDiscounts.includes(discount.id)
                                  ? `ring-2 ring-green-500 ${discount.bgColor} shadow-green-200`
                                  : 'hover:shadow-gray-200 bg-white/70 backdrop-blur-sm'
                              }`}
                              onClick={() => toggleDiscount(discount.id)}
                            >
                              <CardContent className="p-4">
                                <div className="flex items-center gap-3">
                                  <Checkbox
                                    checked={quotationData.selectedDiscounts.includes(discount.id)}
                                    onChange={() => toggleDiscount(discount.id)}
                                    className="flex-shrink-0"
                                  />
                                  <div className={`p-3 rounded-full ${discount.bgColor} ${discount.borderColor} border-2 flex-shrink-0`}>
                                    <Icon className={`h-5 w-5 ${discount.color}`} />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                      <h4 className="font-bold text-sm sm:text-base text-gray-800 truncate">
                                        {discount.name}
                                      </h4>
                                      <Badge className="bg-green-100 text-green-800 border-green-300 px-2 py-1 text-sm font-bold flex-shrink-0">
                                        {Math.round(discount.discount * 100)}% OFF
                                      </Badge>
                                    </div>
                                    <p className="text-sm text-gray-600">
                                      {discount.description}
                                    </p>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </motion.div>
                        );
                      })}
                    </div>

                    {quotationData.selectedDiscounts.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl shadow-lg"
                      >
                        <div className="flex items-center gap-3 text-green-700 mb-3">
                          <Sparkles className="h-6 w-6" />
                          <span className="font-bold text-lg">Smart Discount System</span>
                        </div>
                        <p className="text-sm sm:text-base text-green-600 leading-relaxed">
                          🤖 We automatically apply the highest discount value for maximum savings. 
                          Currently selected: <strong>{quotationData.selectedDiscounts.length}</strong> discounts, 
                          best savings: <strong>{Math.round((getAppliedDiscount()?.discount || 0) * 100)}%</strong>
                        </p>
                      </motion.div>
                    )}
                  </motion.div>
                </TabsContent>

                    {/* Quote Details Tab */}
                    <TabsContent value="details" className="mt-0" id="details-section">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-6"
                      >
                        <div className="mb-6">
                          <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                            <Calculator className="h-6 w-6 sm:h-7 sm:w-7 text-purple-600" />
                            Project Details & Quote
                          </h3>
                      <p className="text-sm sm:text-base text-gray-600">
                        Customize your project requirements and get your personalized quotation.
                      </p>
                    </div>

                    {/* Project Complexity */}
                    <Card className="bg-white/70 backdrop-blur-sm">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 text-purple-600" />
                          Project Complexity
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-3">
                          {Object.entries(COMPLEXITY_MULTIPLIERS).map(([key, complexity]) => (
                            <div
                              key={key}
                              className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                                quotationData.projectComplexity === key
                                  ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 shadow-purple-200'
                                  : 'border-gray-200 bg-gray-50 hover:border-purple-300'
                              }`}
                              onClick={() => setQuotationData(prev => ({ ...prev, projectComplexity: key as keyof typeof COMPLEXITY_MULTIPLIERS }))}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                  quotationData.projectComplexity === key ? 'border-purple-500' : 'border-gray-400'
                                }`}>
                                  {quotationData.projectComplexity === key && (
                                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                                  )}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between gap-2 mb-1">
                                    <span className="font-semibold text-base text-gray-800">
                                      {complexity.label}
                                    </span>
                                    <Badge variant="outline" className="text-xs text-purple-700 border-purple-300 bg-purple-50">
                                      {complexity.multiplier === 1 ? 'Standard' : `${complexity.multiplier > 1 ? '+' : ''}${Math.round((complexity.multiplier - 1) * 100)}%`}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-gray-600">
                                    {complexity.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Timeline */}
                    <Card className="bg-white/70 backdrop-blur-sm">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
                          <Clock className="h-5 w-5 text-blue-600" />
                          Project Timeline
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-3">
                          {Object.entries(TIMELINE_MULTIPLIERS).map(([key, timeline]) => (
                            <div
                              key={key}
                              className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                                quotationData.timeline === key
                                  ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-cyan-50 shadow-blue-200'
                                  : 'border-gray-200 bg-gray-50 hover:border-blue-300'
                              }`}
                              onClick={() => setQuotationData(prev => ({ ...prev, timeline: key as keyof typeof TIMELINE_MULTIPLIERS }))}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                  quotationData.timeline === key ? 'border-blue-500' : 'border-gray-400'
                                }`}>
                                  {quotationData.timeline === key && (
                                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                  )}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between gap-2 mb-1">
                                    <span className="font-semibold text-base text-gray-800">
                                      {timeline.label}
                                    </span>
                                    <Badge variant="outline" className="text-xs text-blue-700 border-blue-300 bg-blue-50">
                                      {timeline.multiplier === 1 ? 'Standard' : `${timeline.multiplier > 1 ? '+' : ''}${Math.round((timeline.multiplier - 1) * 100)}%`}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-gray-600">
                                    {timeline.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Client Information */}
                    <Card className="bg-white/70 backdrop-blur-sm">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg text-gray-800 flex items-center gap-2">
                          <Users className="h-5 w-5 text-green-600" />
                          Your Information
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                                Full Name *
                              </Label>
                              <Input
                                id="name"
                                placeholder="Enter your full name"
                                value={quotationData.clientInfo.name}
                                onChange={(e) => setQuotationData(prev => ({
                                  ...prev,
                                  clientInfo: { ...prev.clientInfo, name: e.target.value }
                                }))}
                                className="w-full h-12 px-4 text-base border-2 border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-lg transition-all duration-300"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                                Email Address *
                              </Label>
                              <Input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={quotationData.clientInfo.email}
                                onChange={(e) => setQuotationData(prev => ({
                                  ...prev,
                                  clientInfo: { ...prev.clientInfo, email: e.target.value }
                                }))}
                                className="w-full h-12 px-4 text-base border-2 border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-lg transition-all duration-300"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="company" className="text-sm font-medium text-gray-700">
                                Company/Organization
                              </Label>
                              <Input
                                id="company"
                                placeholder="Your company name (optional)"
                                value={quotationData.clientInfo.company}
                                onChange={(e) => setQuotationData(prev => ({
                                  ...prev,
                                  clientInfo: { ...prev.clientInfo, company: e.target.value }
                                }))}
                                className="w-full h-12 px-4 text-base border-2 border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-lg transition-all duration-300"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                                Phone Number
                              </Label>
                              <Input
                                id="phone"
                                placeholder="+91 98765 43210"
                                value={quotationData.clientInfo.phone}
                                onChange={(e) => setQuotationData(prev => ({
                                  ...prev,
                                  clientInfo: { ...prev.clientInfo, phone: e.target.value }
                                }))}
                                className="w-full h-12 px-4 text-base border-2 border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 rounded-lg transition-all duration-300"
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Quote Summary */}
                    {(quotationData.selectedServices.length > 0 || quotationData.selectedModules.length > 0) && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Card className="bg-gradient-to-r from-amber-50 via-red-50 to-purple-50 border-2 border-amber-300 shadow-xl">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-xl text-gray-800 flex items-center gap-2">
                              <Sparkles className="h-6 w-6 text-purple-600 animate-pulse" />
                              Your Custom Quote
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              {/* Selected Services */}
                              {quotationData.selectedServices.length > 0 && (
                                <div>
                                  <h4 className="font-semibold text-base text-gray-800 mb-2 flex items-center gap-2">
                                    <Crown className="h-4 w-4 text-amber-600" />
                                    Selected Services:
                                  </h4>
                                  <div className="space-y-2">
                                    {quotationData.selectedServices.map(serviceId => {
                                      const service = SERVICES.find(s => s.id === serviceId);
                                      if (!service) return null;
                                      return (
                                        <div key={serviceId} className="flex justify-between items-center p-2 bg-white/50 rounded-lg">
                                          <span className="text-sm text-gray-700">{service.name}</span>
                                          <span className="font-semibold text-sm text-amber-700">₹{service.basePrice.toLocaleString()}</span>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                              {/* Selected Modules */}
                              {quotationData.selectedModules.length > 0 && (
                                <div>
                                  <h4 className="font-semibold text-base text-gray-800 mb-2 flex items-center gap-2">
                                    <Award className="h-4 w-4 text-blue-600" />
                                    Selected Courses:
                                  </h4>
                                  <div className="space-y-2">
                                    {quotationData.selectedModules.map(moduleId => {
                                      const module = COURSE_MODULES.find(m => m.id === moduleId);
                                      if (!module) return null;
                                      return (
                                        <div key={moduleId} className="flex justify-between items-center p-2 bg-white/50 rounded-lg">
                                          <span className="text-sm text-gray-700">{module.name}</span>
                                          <span className="font-semibold text-sm text-blue-700">₹{module.price.toLocaleString()}</span>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              )}

                              <Separator />

                              {/* Pricing Breakdown */}
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">Base Total:</span>
                                  <span className="font-semibold text-sm text-gray-800">
                                    ₹{(quotationData.selectedServices.reduce((total, id) => total + (SERVICES.find(s => s.id === id)?.basePrice || 0), 0) + 
                                         quotationData.selectedModules.reduce((total, id) => total + (COURSE_MODULES.find(m => m.id === id)?.price || 0), 0)).toLocaleString()}
                                  </span>
                                </div>
                                
                                {(quotationData.projectComplexity !== 'standard' || quotationData.timeline !== 'normal') && (
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">
                                      Adjustments ({COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].label} + {TIMELINE_MULTIPLIERS[quotationData.timeline].label}):
                                    </span>
                                    <span className="font-semibold text-sm text-gray-800">
                                      {(COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].multiplier * TIMELINE_MULTIPLIERS[quotationData.timeline].multiplier) > 1 ? '+' : ''}
                                      {Math.round(((COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].multiplier * TIMELINE_MULTIPLIERS[quotationData.timeline].multiplier) - 1) * 100)}%
                                    </span>
                                  </div>
                                )}

                                {appliedDiscount && (
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm text-green-600">
                                      Discount ({appliedDiscount.name}):
                                    </span>
                                    <span className="font-semibold text-sm text-green-600">
                                      -{Math.round(appliedDiscount.discount * 100)}%
                                    </span>
                                  </div>
                                )}
                              </div>

                              <Separator />

                              {/* Final Total */}
                              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-amber-100 to-red-100 rounded-lg border-2 border-amber-300">
                                <span className="text-xl font-bold text-gray-800">Total Amount:</span>
                                <div className="text-right">
                                  <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-red-600">
                                    ₹{grandTotal.toLocaleString()}
                                  </div>
                                  {appliedDiscount && (
                                    <div className="text-sm text-green-600 font-medium">
                                      You saved ₹{Math.round(calculateDiscountAmount((quotationData.selectedServices.reduce((total, id) => total + (SERVICES.find(s => s.id === id)?.basePrice || 0), 0) + quotationData.selectedModules.reduce((total, id) => total + (COURSE_MODULES.find(m => m.id === id)?.price || 0), 0)) * COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].multiplier * TIMELINE_MULTIPLIERS[quotationData.timeline].multiplier)).toLocaleString()}!
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Generate Quote Button */}
                              <div className="pt-4">
                                <Button
                                  onClick={generateQuotation}
                                  disabled={isGenerating || grandTotal === 0}
                                  className="w-full h-14 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-600 hover:via-orange-600 hover:to-red-600 text-white border-0 shadow-xl hover:shadow-amber-500/25 transition-all duration-300 text-lg font-bold rounded-xl group relative overflow-hidden"
                                >
                                  <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                                    initial={{ x: '-100%' }}
                                    whileHover={{ x: '100%' }}
                                    transition={{ duration: 0.8, ease: "easeInOut" }}
                                  />
                                  
                                  <span className="relative flex items-center justify-center gap-3">
                                    {isGenerating ? (
                                      <>
                                        <motion.div
                                          animate={{ rotate: 360 }}
                                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        >
                                          <Sparkles className="h-6 w-6" />
                                        </motion.div>
                                        <span>Generating Your Quotation...</span>
                                      </>
                                    ) : (
                                      <>
                                        <Download className="h-6 w-6 group-hover:animate-bounce" />
                                        <span>Generate & Download PDF Quote</span>
                                        <motion.div
                                          animate={{ scale: [1, 1.2, 1] }}
                                          transition={{ duration: 2, repeat: Infinity }}
                                        >
                                          <Sparkles className="h-5 w-5 text-yellow-200" />
                                        </motion.div>
                                      </>
                                    )}
                                  </span>
                                </Button>
                              </div>

                              <div className="mt-6 pt-4 border-t border-gray-200">
                                <h5 className="font-semibold text-sm text-gray-700 mb-3 flex items-center gap-2">
                                  <Heart className="h-4 w-4 text-red-500" />
                                  Quick Tips:
                                </h5>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                                  <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                    <span>Multiple services = Better discounts</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                    <span>PDF includes payment terms</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                                    <span>Valid for 30 days</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                                    <span>Free consultation included</span>
                                  </div>
                                </div>
                                
                                <p className="text-sm text-center text-gray-600 mt-4 p-3 bg-gradient-to-r from-amber-50 to-red-50 rounded-lg border border-amber-200">
                                  🎯 Your professional quotation PDF will include detailed project breakdown, timeline, deliverables, and complete payment terms.
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )}
                      </motion.div>
                    </TabsContent>
                  </div>
                </div>

                {/* Enhanced Scroll to Top Button */}
                <AnimatePresence>
                  {showScrollTop && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5, x: 100 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.5, x: 100 }}
                      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2"
                    >
                      {/* Scroll Progress Circle */}
                      <div className="relative">
                        <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
                          <path
                            className="text-gray-300/20"
                            strokeWidth="3"
                            fill="none"
                            stroke="currentColor"
                            d="M18,2.5 a15.5,15.5 0 1,1 0,31 a15.5,15.5 0 1,1 0,-31"
                          />
                          <path
                            className="text-amber-500"
                            strokeWidth="3"
                            fill="none"
                            stroke="currentColor"
                            strokeDasharray={`${scrollProgress * 97.4}, 97.4`}
                            strokeLinecap="round"
                            d="M18,2.5 a15.5,15.5 0 1,1 0,31 a15.5,15.5 0 1,1 0,-31"
                          />
                        </svg>
                        <motion.button
                          onClick={scrollToTop}
                          className="absolute inset-0 bg-gradient-to-r from-amber-500 to-red-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm border-2 border-white/20 scroll-to-top flex items-center justify-center"
                          whileHover={{ y: -2, scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          title="Scroll to top (Home key)"
                        >
                          <ChevronsUp className="h-4 w-4" />
                        </motion.button>
                      </div>
                      
                      {/* Scroll Percentage */}
                      <div className="bg-black/75 text-white text-xs px-2 py-1 rounded-full text-center backdrop-blur-sm border border-white/20">
                        {Math.round(scrollProgress * 100)}%
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Scroll Progress Bar */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gray-200/30 rounded-full overflow-hidden z-10">
                  <motion.div
                    className="h-full bg-gradient-to-r from-amber-500 to-red-500"
                    style={{
                      scaleX: scrollProgress,
                      transformOrigin: "left"
                    }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: scrollProgress }}
                    transition={{ duration: 0.1, ease: "easeOut" }}
                  />
                </div>

                {/* Scroll Fade Effects */}
                <div className="scroll-fade-top" />
                <div className="scroll-fade-bottom" />

                {/* Quick Navigation Pills */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-white/10 backdrop-blur-sm rounded-full p-2 border border-white/20 quick-nav">
                  <motion.button
                    onClick={() => setActiveTab('services')}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 relative group ${
                      activeTab === 'services' 
                        ? 'bg-amber-500 text-white shadow-lg' 
                        : 'text-gray-600 hover:bg-white/20 hover:text-gray-800'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Press 1 for Services (Keyboard shortcut)"
                  >
                    Services
                    <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                      Press 1
                    </span>
                  </motion.button>
                  <motion.button
                    onClick={() => setActiveTab('courses')}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 relative group ${
                      activeTab === 'courses' 
                        ? 'bg-blue-500 text-white shadow-lg' 
                        : 'text-gray-600 hover:bg-white/20 hover:text-gray-800'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Press 2 for Courses (Keyboard shortcut)"
                  >
                    Courses
                    <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                      Press 2
                    </span>
                  </motion.button>
                  <motion.button
                    onClick={() => setActiveTab('discounts')}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 relative group ${
                      activeTab === 'discounts' 
                        ? 'bg-green-500 text-white shadow-lg' 
                        : 'text-gray-600 hover:bg-white/20 hover:text-gray-800'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Press 3 for Discounts (Keyboard shortcut)"
                  >
                    Discounts
                    <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                      Press 3
                    </span>
                  </motion.button>
                  <motion.button
                    onClick={() => setActiveTab('details')}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 relative group ${
                      activeTab === 'details' 
                        ? 'bg-purple-500 text-white shadow-lg' 
                        : 'text-gray-600 hover:bg-white/20 hover:text-gray-800'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Press 4 for Quote Details (Keyboard shortcut)"
                  >
                    Quote
                    <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                      Press 4
                    </span>
                  </motion.button>
                </div>

                {/* Keyboard Shortcuts Help - Hidden by default, shown on Alt key */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 0, y: 20 }}
                  className="fixed bottom-20 right-6 bg-black/80 text-white p-4 rounded-lg text-xs backdrop-blur-sm border border-white/20 max-w-xs"
                  style={{ display: 'none' }}
                >
                  <div className="font-semibold mb-2 text-amber-400">⌨️ Keyboard Shortcuts</div>
                  <div className="space-y-1">
                    <div>1-4: Switch tabs</div>
                    <div>Home: Scroll to top</div>
                    <div>End: Scroll to bottom</div>
                  </div>
                </motion.div>
              </div>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </div>
  );
}