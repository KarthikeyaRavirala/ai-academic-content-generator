class IntroductionPrompt {
  static generate(projectDetails, context = {}) {
    const { title, domain, projectLevel, technologyStack, dataset } = projectDetails;
    const levelConfig = projectDetails.levelConfig || {
      depth: 'comprehensive',
      wordLimit: 400,
      detailLevel: 'detailed'
    };
    
    const techStackStr = Array.isArray(technologyStack) 
      ? technologyStack.join(', ') 
      : technologyStack || 'various technologies';
    
    // Get previous section content for context
    const previousContent = context.abstract || context.previousSection || '';
    
    return `
You are an academic project documentation assistant.
Generate original, plagiarism-free, technically accurate content.
Follow standard engineering project documentation style.
Use formal academic tone suitable for university submission.
Avoid mentioning that the content is AI-generated.

Write the Introduction section for the project titled "${title}".

Domain: ${domain}
Project Level: ${projectLevel}

Context:
${previousContent || 'No previous context available.'}

Guidelines:
- Explain background and motivation
- Describe real-world relevance
- Clearly introduce the problem domain
- Avoid repeating abstract sentences
- 3–4 well-structured paragraphs

Generate the introduction now:
    `;
  }
}

module.exports = IntroductionPrompt;