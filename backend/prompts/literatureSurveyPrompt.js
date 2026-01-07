class LiteratureSurveyPrompt {
  static generate(projectDetails, context = {}) {
    const { title, domain, projectLevel, technologyStack } = projectDetails;
    const levelConfig = projectDetails.levelConfig || {
      depth: 'comprehensive',
      wordLimit: 600,
      detailLevel: 'detailed'
    };
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    // Get previous sections for context
    const abstractContent = context.abstract || '';
    const introductionContent = context.introduction || '';
    
    return `
You are an academic project documentation assistant.
Generate original, plagiarism-free, technically accurate content.
Follow standard engineering project documentation style.
Use formal academic tone suitable for university submission.
Avoid mentioning that the content is AI-generated.

Write a Literature Survey for the project titled "${title}".

Domain: ${domain}
Project Level: ${projectLevel}

Guidelines:
- Summarize 4–6 existing approaches or studies
- Highlight limitations of existing methods
- Maintain third-person academic tone
- Do not include author names or paper titles
- End with a clear research gap paragraph

Context from previous sections:
- Abstract: ${abstractContent || 'Not available'}
- Introduction: ${introductionContent || 'Not available'}

Generate the literature survey now:
    `;
  }
}

module.exports = LiteratureSurveyPrompt;