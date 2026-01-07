class MethodologyPrompt {
  static generate(projectDetails, context = {}) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = projectDetails.levelConfig || {
      depth: 'comprehensive',
      wordLimit: 600,
      detailLevel: 'detailed'
    };
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    // Get previous sections for context
    const objectivesContent = context.objectives || '';
    const problemStatementContent = context.problem_statement || '';
    
    // Domain-specific instructions
    let domainSpecificInstructions = '';
    if (domain.toLowerCase().includes('ai') || domain.toLowerCase().includes('machine learning')) {
      domainSpecificInstructions = '- Include: ML model selection, training methodology, validation approach, evaluation metrics';
    } else if (domain.toLowerCase().includes('web') || domain.toLowerCase().includes('web development')) {
      domainSpecificInstructions = '- Include: Architecture design, technology stack justification, development approach, testing strategy';
    } else if (domain.toLowerCase().includes('iot')) {
      domainSpecificInstructions = '- Include: Hardware selection, sensor integration, communication protocols, data processing approach';
    } else if (domain.toLowerCase().includes('cyber') || domain.toLowerCase().includes('cybersecurity')) {
      domainSpecificInstructions = '- Include: Security framework, threat analysis, implementation approach, validation methodology';
    } else {
      domainSpecificInstructions = '- Include: Detailed approach, tools, techniques, and procedures used';
    }
    
    return `
You are an academic project documentation assistant.
Generate original, plagiarism-free, technically accurate content.
Follow standard engineering project documentation style.
Use formal academic tone suitable for university submission.
Avoid mentioning that the content is AI-generated.

Write the Methodology section for the project titled "${title}".

Domain: ${domain}
Project Level: ${projectLevel}
Technologies: ${techStackStr}
Dataset: ${dataset || 'Not specified'}

Guidelines:
- Explain system workflow step-by-step
- Include data collection, preprocessing, model/system design, implementation, and evaluation
- Use subheadings if necessary
- Avoid code
- Maintain technical depth suitable for "${projectLevel}"
${domainSpecificInstructions}

Context from previous sections:
- Objectives: ${objectivesContent || 'Not available'}
- Problem Statement: ${problemStatementContent || 'Not available'}

Generate the methodology now:
    `;
  }
}

module.exports = MethodologyPrompt;