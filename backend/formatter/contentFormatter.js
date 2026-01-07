class ContentFormatter {
  /**
   * Format academic content for presentation
   */
  static formatForPresentation(generatedContent, projectDetails) {
    const formattedContent = {
      metadata: {
        title: projectDetails.title,
        domain: projectDetails.domain,
        projectLevel: projectDetails.projectLevel,
        technologyStack: projectDetails.technologyStack,
        dataset: projectDetails.dataset,
        generatedAt: new Date().toISOString()
      },
      sections: {}
    };

    // Format each section
    for (const [sectionName, content] of Object.entries(generatedContent)) {
      formattedContent.sections[sectionName] = this.formatSection(sectionName, content);
    }

    return formattedContent;
  }

  /**
   * Format individual section content
   */
  static formatSection(sectionName, content) {
    // Clean up the content
    let formattedContent = content.trim();

    // Remove any common AI assistant phrases
    formattedContent = formattedContent.replace(/^Here is the .+:/i, '').trim();
    formattedContent = formattedContent.replace(/^The .+ is:/i, '').trim();
    
    // Ensure proper capitalization and punctuation
    if (sectionName === 'references') {
      formattedContent = this.formatReferences(formattedContent);
    }

    return formattedContent;
  }

  /**
   * Format references section specifically
   */
  static formatReferences(content) {
    // Split by common reference separators and format as a list
    const references = content
      .split(/\n\s*\n|\d+\.\s+|\[\d+\]\s+/)
      .filter(ref => ref.trim().length > 0)
      .map(ref => ref.trim())
      .filter(ref => ref.length > 10); // Filter out very short entries

    return references.join('\n\n');
  }

  /**
   * Format content for different output types
   */
  static formatForOutputType(generatedContent, projectDetails, outputType = 'web') {
    const formatted = this.formatForPresentation(generatedContent, projectDetails);

    switch (outputType) {
      case 'pdf':
        return this.formatForPDF(formatted);
      case 'ppt':
        return this.formatForPPT(formatted);
      case 'doc':
        return this.formatForDOC(formatted);
      case 'web':
      default:
        return formatted;
    }
  }

  /**
   * Format for PDF generation
   */
  static formatForPDF(formattedContent) {
    // Add page breaks, headers, and other PDF-specific formatting
    return {
      ...formattedContent,
      format: 'pdf',
      styling: {
        fontSize: 12,
        lineHeight: 1.5,
        margins: [50, 50, 50, 50]
      }
    };
  }

  /**
   * Format for PowerPoint
   */
  static formatForPPT(formattedContent) {
    const pptContent = { ...formattedContent };
    pptContent.slides = {};

    // Convert sections to slides
    for (const [sectionName, content] of Object.entries(formattedContent.sections)) {
      // Create slide-friendly content
      const slideContent = this.createSlideContent(sectionName, content);
      pptContent.slides[sectionName] = slideContent;
    }

    pptContent.format = 'ppt';
    return pptContent;
  }

  /**
   * Create slide-friendly content
   */
  static createSlideContent(sectionName, content) {
    // Break content into bullet points or key phrases
    const lines = content.split(/\n\s*\n|\. /);
    const bulletPoints = lines
      .filter(line => line.trim().length > 0)
      .map(line => line.trim().replace(/^[•\-]\s*/, ''))
      .filter(line => line.length > 5); // Filter out very short lines

    return {
      title: this.getSectionTitle(sectionName),
      bulletPoints: bulletPoints.slice(0, 6), // Limit to 6 bullet points per slide
      fullContent: content
    };
  }

  /**
   * Get proper title for a section
   */
  static getSectionTitle(sectionName) {
    const titles = {
      'abstract': 'Abstract',
      'introduction': 'Introduction',
      'literature_survey': 'Literature Survey',
      'problem_statement': 'Problem Statement',
      'objectives': 'Objectives',
      'methodology': 'Methodology',
      'results_discussion': 'Results and Discussion',
      'conclusion': 'Conclusion',
      'references': 'References'
    };

    return titles[sectionName] || sectionName.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  /**
   * Format for DOC (Word) output
   */
  static formatForDOC(formattedContent) {
    return {
      ...formattedContent,
      format: 'doc',
      styling: {
        fontSize: 11,
        font: 'Times New Roman',
        spacing: {
          paragraph: 6,
          line: 12
        }
      }
    };
  }

  /**
   * Extract key points from content
   */
  static extractKeyPoints(content, maxPoints = 5) {
    const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 10);
    const keyPoints = sentences.slice(0, maxPoints).map(s => s.trim());
    return keyPoints;
  }
}

module.exports = ContentFormatter;