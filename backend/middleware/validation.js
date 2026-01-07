const validateProjectInput = (req, res, next) => {
  const { title, domain, projectLevel, technologyStack, dataset, sections } = req.body;

  // Validate required fields
  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Project title is required and must be a non-empty string'
    });
  }

  if (!domain || typeof domain !== 'string' || domain.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Project domain is required and must be a non-empty string'
    });
  }

  const validProjectLevels = ['mini', 'major', 'research'];
  if (!projectLevel || !validProjectLevels.includes(projectLevel.toLowerCase())) {
    return res.status(400).json({
      success: false,
      message: 'Project level is required and must be one of: mini, major, research'
    });
  }

  // technologyStack can be a string or array, validate accordingly
  if (technologyStack && typeof technologyStack !== 'string' && !Array.isArray(technologyStack)) {
    return res.status(400).json({
      success: false,
      message: 'Technology stack must be a string or an array of strings'
    });
  }

  // dataset is optional but if provided, should be a string
  if (dataset && typeof dataset !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Dataset must be a string if provided'
    });
  }

  // sections is optional but if provided, should be an array of strings
  if (sections && (!Array.isArray(sections) || sections.some(s => typeof s !== 'string'))) {
    return res.status(400).json({
      success: false,
      message: 'Sections must be an array of strings if provided'
    });
  }

  next();
};

module.exports = { validateProjectInput };