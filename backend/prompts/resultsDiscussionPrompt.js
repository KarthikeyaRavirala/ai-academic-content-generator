class ResultsDiscussionPrompt {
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
    const methodologyContent = context.methodology || '';
    const objectivesContent = context.objectives || '';
    
    // Domain-specific instructions
    let domainSpecificInstructions = '';
    if (domain.toLowerCase().includes('ai') || domain.toLowerCase().includes('machine learning')) {
      domainSpecificInstructions = '- Include: Model performance metrics, accuracy results, comparison with baseline models, feature importance';
    } else if (domain.toLowerCase().includes('web') || domain.toLowerCase().includes('web development')) {
      domainSpecificInstructions = '- Include: Performance benchmarks, user experience metrics, load testing results, security assessments';
    } else if (domain.toLowerCase().includes('iot')) {
      domainSpecificInstructions = '- Include: Sensor data accuracy, communication reliability, power consumption, system response times';
    } else if (domain.toLowerCase().includes('cyber') || domain.toLowerCase().includes('cybersecurity')) {
      domainSpecificInstructions = '- Include: Security test results, vulnerability assessments, protection effectiveness, compliance metrics';
    } else {
      domainSpecificInstructions = '- Include: Experimental results, performance metrics, comparison with existing approaches';
    }
    
    return `
You are an academic project documentation assistant.
Generate original, plagiarism-free, technically accurate content.
Follow standard engineering project documentation style.
Use formal academic tone suitable for university submission.
Avoid mentioning that the content is AI-generated.

Write the Results and Discussion section for the project titled "${title}".

Guidelines:
- Describe expected or obtained results
- Mention evaluation metrics (accuracy, efficiency, performance, etc.)
- Discuss strengths and limitations of the system
- Do not fabricate exact numerical values
- Use academic discussion tone
${domainSpecificInstructions}

Context from previous sections:
- Methodology: ${methodologyContent || 'Not available'}
- Objectives: ${objectivesContent || 'Not available'}

Generate the results and discussion now:
    `;
  }
}

module.exports = ResultsDiscussionPrompt;