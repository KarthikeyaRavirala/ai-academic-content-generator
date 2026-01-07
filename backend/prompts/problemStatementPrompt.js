class ProblemStatementPrompt {
  static generate(projectDetails, context = {}) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = projectDetails.levelConfig || {
      depth: 'comprehensive',
      wordLimit: 200,
      detailLevel: 'detailed'
    };
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    // Get previous sections for context
    const abstractContent = context.abstract || '';
    const introductionContent = context.introduction || '';
    const literatureContent = context.literature_survey || '';
    
    return `
You are an academic project documentation assistant.
Generate original, plagiarism-free, technically accurate content.
Follow standard engineering project documentation style.
Use formal academic tone suitable for university submission.
Avoid mentioning that the content is AI-generated.

Write a clear Problem Statement for the project titled "${title}".

Based on:
- Introduction: ${introductionContent || 'Not available'}
- Literature Survey: ${literatureContent || 'Not available'}

Guidelines:
- 1–2 concise paragraphs
- Clearly define the core problem
- Mention why existing solutions are insufficient
- Avoid proposing solutions here

Generate the problem statement now:
    `;
  }
}

module.exports = ProblemStatementPrompt;