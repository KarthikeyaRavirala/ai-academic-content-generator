class AbstractPrompt {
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
    
    return `
You are an academic project documentation assistant.
Generate original, plagiarism-free, technically accurate content.
Follow standard engineering project documentation style.
Use formal academic tone suitable for university submission.
Avoid mentioning that the content is AI-generated.

Write an academic abstract for the project titled "${title}".

Domain: ${domain}
Project Level: ${projectLevel}
Technologies Used: ${techStackStr}

Guidelines:
- Length: 150–250 words
- Include problem context, proposed solution, methodology overview, and expected results
- Use formal IEEE-style academic tone
- Do not use bullet points
- Do not add references or citations

Generate the abstract now:
    `;
  }
}

module.exports = AbstractPrompt;