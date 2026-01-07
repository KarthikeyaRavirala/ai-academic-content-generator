const config = require('../config/config');

/**
 * Get project level configuration
 * @param {string} level - Project level (mini, major, research)
 * @returns {Object} Configuration for the specified project level
 */
const getProjectLevelConfig = (level) => {
  const normalizedLevel = level.toLowerCase();
  
  if (!config.content.projectLevels[normalizedLevel]) {
    throw new Error(`Invalid project level: ${level}. Must be one of: ${Object.keys(config.content.projectLevels).join(', ')}`);
  }
  
  return config.content.projectLevels[normalizedLevel];
};

/**
 * Adjust content based on project level
 * @param {string} content - Original content
 * @param {string} level - Project level
 * @returns {string} Adjusted content based on level requirements
 */
const adjustContentForLevel = (content, level) => {
  const levelConfig = getProjectLevelConfig(level);
  
  // This is a simplified implementation - in a real app, you might want to
  // implement more sophisticated content adjustment based on the level
  switch (levelConfig.detailLevel) {
    case 'overview':
      // For mini projects, provide a more concise version
      return truncateContent(content, levelConfig.wordLimit);
    case 'detailed':
      // For major projects, keep the content as is or slightly expand
      return ensureMinimumLength(content, levelConfig.wordLimit);
    case 'in-depth':
      // For research projects, expand with more detail
      return expandContent(content, levelConfig.wordLimit);
    default:
      return content;
  }
};

/**
 * Truncate content to fit within word limit
 * @param {string} content - Content to truncate
 * @param {number} wordLimit - Maximum number of words
 * @returns {string} Truncated content
 */
const truncateContent = (content, wordLimit) => {
  const words = content.split(/\s+/);
  if (words.length <= wordLimit) {
    return content;
  }
  
  return words.slice(0, wordLimit).join(' ') + '...';
};

/**
 * Ensure content meets minimum length requirements
 * @param {string} content - Content to adjust
 * @param {number} minLength - Minimum number of words
 * @returns {string} Content with minimum length
 */
const ensureMinimumLength = (content, minLength) => {
  const words = content.split(/\s+/);
  if (words.length >= minLength) {
    return content;
  }
  
  // In a real implementation, this would involve expanding the content
  // For now, we'll just return the content as is
  return content;
};

/**
 * Expand content to meet research-level requirements
 * @param {string} content - Content to expand
 * @param {number} targetLength - Target length in words
 * @returns {string} Expanded content
 */
const expandContent = (content, targetLength) => {
  const words = content.split(/\s+/);
  if (words.length >= targetLength) {
    return content;
  }
  
  // In a real implementation, this would involve using AI to expand the content
  // For now, we'll just return the content as is
  return content;
};

/**
 * Validate project level
 * @param {string} level - Project level to validate
 * @returns {boolean} True if valid, false otherwise
 */
const isValidProjectLevel = (level) => {
  if (!level) return false;
  return Object.keys(config.content.projectLevels).includes(level.toLowerCase());
};

module.exports = {
  getProjectLevelConfig,
  adjustContentForLevel,
  truncateContent,
  ensureMinimumLength,
  expandContent,
  isValidProjectLevel
};