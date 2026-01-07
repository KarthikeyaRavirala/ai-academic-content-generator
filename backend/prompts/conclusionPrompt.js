class ConclusionPrompt {
  static generate(projectDetails, context = {}) {
    const { title, domain, projectLevel, technologyStack } = projectDetails;
    const levelConfig = projectDetails.levelConfig || {
      depth: 'comprehensive',
      wordLimit: 300,
      detailLevel: 'detailed'
    };
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    // Get previous sections for context
    const resultsContent = context.results_discussion || '';
    const objectivesContent = context.objectives || '';
    
    return `
You are an academic project documentation assistant.
Generate original, plagiarism-free, technically accurate content.
Follow standard engineering project documentation style.
Use formal academic tone suitable for university submission.
Avoid mentioning that the content is AI-generated.

Write the Conclusion and Future Work section for the project titled "${title}".

Guidelines:
- Summarize project contributions
- Restate how objectives were achieved
- Provide 4–6 realistic future enhancements
- Avoid exaggerated claims

Context from previous sections:
- Results and Discussion: ${resultsContent || 'Not available'}
- Objectives: ${objectivesContent || 'Not available'}

Generate the conclusion and future work now:
    `;
  }
}

module.exports = ConclusionPrompt;