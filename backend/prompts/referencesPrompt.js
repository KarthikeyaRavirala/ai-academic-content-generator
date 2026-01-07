class ReferencesPrompt {
  static generate(projectDetails, context = {}) {
    const { title, domain, projectLevel, technologyStack } = projectDetails;
    const levelConfig = projectDetails.levelConfig || {
      depth: 'comprehensive',
      wordLimit: 500,
      detailLevel: 'detailed'
    };
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    // Get previous sections for context
    const conclusionContent = context.conclusion || '';
    const literatureContent = context.literature_survey || '';
    
    // Domain-specific references
    let domainSpecificRefs = '';
    if (domain.toLowerCase().includes('ai') || domain.toLowerCase().includes('machine learning')) {
      domainSpecificRefs = 'AI/ML research papers, conference proceedings (ICML, NeurIPS, CVPR), foundational ML textbooks';
    } else if (domain.toLowerCase().includes('web') || domain.toLowerCase().includes('web development')) {
      domainSpecificRefs = 'Web development frameworks documentation, software engineering research, web standards publications';
    } else if (domain.toLowerCase().includes('iot')) {
      domainSpecificRefs = 'IoT protocols standards, sensor technology papers, embedded systems research';
    } else if (domain.toLowerCase().includes('cyber') || domain.toLowerCase().includes('cybersecurity')) {
      domainSpecificRefs = 'Security frameworks, cryptography research, network security standards';
    } else {
      domainSpecificRefs = 'Domain-specific research papers, technical documentation, industry standards';
    }
    
    return `
You are an academic project documentation assistant.
Generate original, plagiarism-free, technically accurate content.
Follow standard engineering project documentation style.
Use formal academic tone suitable for university submission.
Avoid mentioning that the content is AI-generated.

Generate a References section for the project titled "${title}".

Guidelines:
- Provide 6–8 references
- Use IEEE citation style
- Use general domain-relevant sources (journals, conferences, surveys)
- Publication years between 2022 and 2025
- Do not include DOIs or URLs

Focus on: ${domainSpecificRefs}

Context from previous sections:
- Literature Survey: ${literatureContent || 'Not available'}
- Conclusion: ${conclusionContent || 'Not available'}

Generate the references now in IEEE format:
    `;
  }
}

module.exports = ReferencesPrompt;