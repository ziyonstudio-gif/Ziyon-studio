// This is a temporary file to redesign the PDF structure
// Will replace the main file once complete

const downloadPDF = (content: string) => {
  try {
    import('jspdf').then(({ jsPDF }) => {
      const doc = new jsPDF('portrait', 'mm', 'a4');
      
      // Document setup
      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 25;
      const usableWidth = pageWidth - (margin * 2);
      let yPosition = margin;
      
      // Professional color palette
      const colors = {
        primary: '#000000',
        accent: '#FFD700',
        orange: '#D97706',
        text: '#1F2937',
        lightText: '#6B7280',
        success: '#16A34A',
        white: '#FFFFFF',
        lightBg: '#F8FAFC',
        border: '#E5E7EB'
      };
      
      // Currency formatter
      const formatCurrency = (amount) => `₹${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
      
      // Professional table function
      const addProfessionalTable = (headers, rows, options = {}) => {
        const {
          title,
          columnWidths,
          columnAlignments = headers.map(() => 'left'),
          headerColor = colors.orange,
          currencyColumns = []
        } = options;
        
        const defaultWidths = headers.map(() => usableWidth / headers.length);
        const colWidths = columnWidths || defaultWidths;
        
        // Add table title
        if (title) {
          doc.setTextColor(colors.orange);
          doc.setFontSize(12);
          doc.setFont('helvetica', 'bold');
          doc.text(title, margin, yPosition);
          yPosition += 10;
        }
        
        // Table border
        doc.setDrawColor(colors.border);
        doc.setLineWidth(0.8);
        doc.rect(margin, yPosition, usableWidth, (rows.length + 1) * 12);
        
        // Header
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
          currentX += colWidth;
        });
        
        yPosition += 12;
        
        // Rows
        doc.setTextColor(colors.text);
        rows.forEach((row, rowIndex) => {
          if (rowIndex % 2 === 1) {
            doc.setFillColor(colors.lightBg);
            doc.rect(margin + 0.5, yPosition + 0.5, usableWidth - 1, 11, 'F');
          }
          
          let currentX = margin;
          row.forEach((cell, cellIndex) => {
            const colWidth = colWidths[cellIndex];
            const alignment = columnAlignments[cellIndex];
            let cellText = String(cell);
            
            if (currencyColumns.includes(cellIndex) && typeof cell === 'number') {
              cellText = formatCurrency(cell);
              doc.setFont('helvetica', 'bold');
            } else {
              doc.setFont('helvetica', 'normal');
            }
            
            const textX = currentX + (alignment === 'center' ? colWidth / 2 : alignment === 'right' ? colWidth - 5 : 5);
            doc.text(cellText, textX, yPosition + 7, { align: alignment });
            currentX += colWidth;
          });
          
          yPosition += 12;
        });
        
        yPosition += 15;
      };
      
      // ===== DOCUMENT HEADER =====
      doc.setFillColor(colors.primary);
      doc.rect(0, 0, pageWidth, 40, 'F');
      
      // Logo area
      doc.setFillColor(colors.accent);
      doc.rect(margin, 8, 45, 24, 'F');
      
      doc.setTextColor(colors.primary);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('ZION', margin + 22.5, 22, { align: 'center' });
      
      doc.setTextColor(colors.white);
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('STUDIO', margin + 50, 22);
      
      doc.setTextColor(colors.accent);
      doc.setFontSize(9);
      doc.text('PROFESSIONAL DESIGN & DEVELOPMENT SOLUTIONS', margin + 50, 28);
      
      // Quote metadata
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
      
      // ===== TITLE =====
      doc.setTextColor(colors.orange);
      doc.setFontSize(18);
      doc.setFont('helvetica', 'bold');
      doc.text('PROFESSIONAL DESIGN QUOTATION', pageWidth / 2, yPosition, { align: 'center' });
      
      yPosition += 8;
      doc.setDrawColor(colors.accent);
      doc.setLineWidth(1.5);
      doc.line(pageWidth / 2 - 60, yPosition, pageWidth / 2 + 60, yPosition);
      yPosition += 15;
      
      // ===== CLIENT INFO =====
      doc.setFillColor(colors.lightBg);
      doc.rect(margin, yPosition, usableWidth, 12, 'F');
      doc.setDrawColor(colors.border);
      doc.rect(margin, yPosition, usableWidth, 12);
      
      doc.setTextColor(colors.orange);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('CLIENT INFORMATION', margin + 8, yPosition + 8);
      
      yPosition += 20;
      
      // Client details layout
      const clientDetails = [
        { label: 'Client Name', value: quotationData.clientInfo.name },
        { label: 'Email Address', value: quotationData.clientInfo.email },
        ...(quotationData.clientInfo.company ? [{ label: 'Company', value: quotationData.clientInfo.company }] : []),
        ...(quotationData.clientInfo.phone ? [{ label: 'Phone Number', value: quotationData.clientInfo.phone }] : [])
      ];
      
      const leftColumnX = margin + 8;
      const rightColumnX = margin + usableWidth / 2 + 8;
      const startY = yPosition;
      
      clientDetails.forEach((detail, index) => {
        const isLeftColumn = index % 2 === 0;
        const currentX = isLeftColumn ? leftColumnX : rightColumnX;
        const currentY = startY + Math.floor(index / 2) * 14;
        
        doc.setTextColor(colors.lightText);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'bold');
        doc.text(detail.label.toUpperCase(), currentX, currentY);
        
        doc.setTextColor(colors.text);
        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.text(detail.value, currentX, currentY + 6);
      });
      
      yPosition = startY + Math.ceil(clientDetails.length / 2) * 14 + 15;
      
      // ===== SERVICES =====
      if (quotationData.selectedServices.length > 0) {
        const serviceRows = quotationData.selectedServices.map(serviceId => {
          const service = SERVICES.find(s => s.id === serviceId);
          return service ? [
            service.name,
            service.description.length > 80 ? service.description.substring(0, 77) + '...' : service.description,
            service.basePrice
          ] : null;
        }).filter(Boolean);
        
        addProfessionalTable(
          ['Service', 'Description', 'Price'],
          serviceRows,
          {
            title: 'DESIGN SERVICES',
            columnWidths: [usableWidth * 0.25, usableWidth * 0.55, usableWidth * 0.2],
            columnAlignments: ['left', 'left', 'right'],
            currencyColumns: [2]
          }
        );
      }
      
      // ===== MODULES =====
      if (quotationData.selectedModules.length > 0) {
        const moduleRows = quotationData.selectedModules.map(moduleId => {
          const module = COURSE_MODULES.find(m => m.id === moduleId);
          return module ? [module.name, module.duration, module.price] : null;
        }).filter(Boolean);
        
        addProfessionalTable(
          ['Course Module', 'Duration', 'Price'],
          moduleRows,
          {
            title: 'EDUCATION MODULES',
            columnWidths: [usableWidth * 0.5, usableWidth * 0.25, usableWidth * 0.25],
            columnAlignments: ['left', 'center', 'right'],
            headerColor: '#2563EB',
            currencyColumns: [2]
          }
        );
      }
      
      // ===== PROJECT SPECS =====
      doc.setFillColor(colors.lightBg);
      doc.rect(margin, yPosition, usableWidth, 25, 'F');
      doc.setDrawColor(colors.border);
      doc.rect(margin, yPosition, usableWidth, 25);
      
      doc.setTextColor(colors.orange);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('PROJECT SPECIFICATIONS', margin + 8, yPosition + 8);
      
      yPosition += 15;
      doc.setTextColor(colors.text);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Complexity Level: ${COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].label}`, margin + 8, yPosition);
      doc.text(`Project Timeline: ${TIMELINE_MULTIPLIERS[quotationData.timeline].label}`, margin + 8, yPosition + 6);
      
      yPosition += 20;
      
      // ===== PRICING =====
      const baseTotal = quotationData.selectedServices.reduce((total, id) => total + (SERVICES.find(s => s.id === id)?.basePrice || 0), 0) + 
                       quotationData.selectedModules.reduce((total, id) => total + (COURSE_MODULES.find(m => m.id === id)?.price || 0), 0);
      
      const adjustmentMultiplier = COMPLEXITY_MULTIPLIERS[quotationData.projectComplexity].multiplier * TIMELINE_MULTIPLIERS[quotationData.timeline].multiplier;
      const adjustedTotal = baseTotal * adjustmentMultiplier;
      const finalTotal = appliedDiscount ? adjustedTotal * (1 - appliedDiscount.discount) : adjustedTotal;
      
      const pricingRows = [
        ['Base Services & Modules Total', '', baseTotal],
        ...(adjustmentMultiplier !== 1 ? [
          [`Project Adjustments (${Math.round((adjustmentMultiplier - 1) * 100)}%)`, 
           Math.round(baseTotal * (adjustmentMultiplier - 1)), 
           adjustedTotal]
        ] : []),
        ...(appliedDiscount ? [
          [`Discount Applied - ${appliedDiscount.name} (${Math.round(appliedDiscount.discount * 100)}%)`, 
           -Math.round(adjustedTotal * appliedDiscount.discount), 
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
          currencyColumns: [1, 2]
        }
      );
      
      // ===== TOTAL =====
      doc.setFillColor('#DC2626');
      doc.rect(margin, yPosition, usableWidth, 18, 'F');
      
      doc.setTextColor(colors.white);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('TOTAL AMOUNT:', margin + 8, yPosition + 12);
      
      doc.setFontSize(18);
      doc.text(formatCurrency(grandTotal), pageWidth - margin - 8, yPosition + 12, { align: 'right' });
      
      yPosition += 25;
      
      if (appliedDiscount) {
        doc.setTextColor(colors.success);
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(`🎉 You saved ${formatCurrency(Math.round(adjustedTotal * appliedDiscount.discount))} with the ${appliedDiscount.name}!`, pageWidth / 2, yPosition, { align: 'center' });
        yPosition += 15;
      }
      
      // ===== TERMS =====
      doc.setTextColor(colors.orange);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('PAYMENT TERMS & CONDITIONS', margin, yPosition);
      yPosition += 10;
      
      const terms = [
        '• 50% advance payment required to initiate project work',
        '• Remaining 50% payable upon project completion and delivery',
        '• All quoted prices are inclusive of applicable taxes',
        '• Project timeline commences from advance payment confirmation',
        '• Two (2) rounds of revisions included in quoted price',
        '• Additional revisions charged at ₹2,000 per round',
        '• Cancellation after work commencement: No refund of advance payment'
      ];
      
      doc.setTextColor(colors.text);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      
      terms.forEach(term => {
        doc.text(term, margin, yPosition);
        yPosition += 5;
      });
      
      yPosition += 10;
      
      // ===== DELIVERABLES =====
      doc.setTextColor(colors.orange);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('PROJECT DELIVERABLES', margin, yPosition);
      yPosition += 10;
      
      const deliverables = [
        '✓ Complete project files in industry-standard formats',
        '✓ Editable source files (AI, PSD, Figma, etc.)',
        '✓ High-resolution exports for print and digital use',
        '✓ Comprehensive brand guidelines (if applicable)',
        '✓ Project documentation and style guide',
        '✓ 30 days complimentary post-delivery support'
      ];
      
      doc.setTextColor(colors.text);
      doc.setFontSize(9);
      
      deliverables.forEach(item => {
        doc.text(item, margin, yPosition);
        yPosition += 5;
      });
      
      // ===== FOOTER =====
      yPosition = pageHeight - 40;
      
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
        'Website: www.zionstudio.design'
      ];
      
      contactInfo.forEach(info => {
        doc.text(info, margin + 5, yPosition);
        yPosition += 3.5;
      });
      
      // Final notes
      yPosition = pageHeight - 15;
      doc.setTextColor(colors.lightText);
      doc.setFontSize(8);
      doc.text('This quotation is valid for 30 days. Thank you for choosing Ziyon Studio!', pageWidth / 2, yPosition, { align: 'center' });
      
      // Save PDF
      const fileName = `Ziyon_Studio_Quote_${quoteNumber}_${quotationData.clientInfo.name.replace(/\s+/g, '_')}.pdf`;
      doc.save(fileName);
      
    }).catch(error => {
      console.error('PDF generation error:', error);
      // Fallback code here
    });
    
  } catch (error) {
    console.error('Download error:', error);
  }
};