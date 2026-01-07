class ObjectivesPrompt {
  static generate(projectDetails, context = {}) {
    const { title, domain, projectLevel, technologyStack } = projectDetails;
    const levelConfig = projectDetails.levelConfig || {
      depth: 'comprehensive',
      wordLimit: 200,
      detailLevel: 'detailed'
    };
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    // Get previous sections for context
    const problemStatementContent = context.problem_statement || '';
    const literatureContent = context.literature_survey || '';
    
    return `
You are an academic project documentation assistant.
Generate original, plagiarism-free, technically accurate content.
Follow standard engineering project documentation style.
Use formal academic tone suitable for university submission.
Avoid mentioning that the content is AI-generated.

Generate the Objectives of the project titled "${title}".

Guidelines:
- 5–7 bullet points
- Each objective should start with an action verb
- Align objectives with project level "${projectLevel}"
- Keep objectives realistic and measurable

Context from previous sections:
- Problem Statement: ${problemStatementContent || 'Not available'}
- Literature Survey: ${literatureContent || 'Not available'}

Generate the objectives now:
    `;
  }
}

module.exports = ObjectivesPrompt;