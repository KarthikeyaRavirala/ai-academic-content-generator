const AcademicContentGenerator = require('../generator/academicContentGenerator');
const ContentFormatter = require('../formatter/contentFormatter');
const config = require('../config/config');

// Initialize Academic Content Generator
const contentGenerator = new AcademicContentGenerator();

const generateAcademicContent = async (req, res) => {
  try {
    const { title, domain, projectLevel, technologyStack, dataset, sections, outputFormat } = req.body;

    // Use all sections if none specified
    const sectionsToGenerate = sections && sections.length > 0 
      ? sections.filter(section => config.content.supportedSections.includes(section.toLowerCase()))
      : config.content.supportedSections;

    // Prepare project details for AI service
    const projectDetails = {
      title,
      domain,
      projectLevel,
      technologyStack,
      dataset
    };

    // Generate content for each requested section with context memory and domain awareness
    let generatedContent;
    if (sectionsToGenerate.length === config.content.supportedSections.length) {
      // If all sections are requested, generate with full context flow
      generatedContent = await contentGenerator.generateAcademicContent(projectDetails);
    } else {
      // If specific sections are requested, generate with context memory
      generatedContent = await contentGenerator.generateSpecificSections(sectionsToGenerate, projectDetails);
    }

    // Format the content based on requested output format
    const formattedContent = ContentFormatter.formatForOutputType(
      generatedContent, 
      projectDetails, 
      outputFormat || 'web'
    );

    // Return the generated content
    res.json({
      success: true,
      message: 'Academic content generated successfully',
      data: formattedContent
    });

  } catch (error) {
    console.error('Error in generateAcademicContent:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating academic content',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

module.exports = {
  generateAcademicContent
};