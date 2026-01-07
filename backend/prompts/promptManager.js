const AbstractPrompt = require('./abstractPrompt');
const IntroductionPrompt = require('./introductionPrompt');
const LiteratureSurveyPrompt = require('./literatureSurveyPrompt');
const ProblemStatementPrompt = require('./problemStatementPrompt');
const ObjectivesPrompt = require('./objectivesPrompt');
const MethodologyPrompt = require('./methodologyPrompt');
const ResultsDiscussionPrompt = require('./resultsDiscussionPrompt');
const ConclusionPrompt = require('./conclusionPrompt');
const ReferencesPrompt = require('./referencesPrompt');

class PromptManager {
  static getPromptGenerator(sectionType) {
    const generators = {
      'abstract': AbstractPrompt,
      'introduction': IntroductionPrompt,
      'literature_survey': LiteratureSurveyPrompt,
      'problem_statement': ProblemStatementPrompt,
      'objectives': ObjectivesPrompt,
      'methodology': MethodologyPrompt,
      'results_discussion': ResultsDiscussionPrompt,
      'conclusion': ConclusionPrompt,
      'references': ReferencesPrompt
    };

    return generators[sectionType.toLowerCase()] || null;
  }

  static generatePrompt(sectionType, projectDetails, context = {}) {
    const generator = this.getPromptGenerator(sectionType);
    if (!generator) {
      throw new Error(`No prompt generator found for section type: ${sectionType}`);
    }

    return generator.generate(projectDetails, context);
  }

  static getAllSections() {
    return [
      'abstract',
      'introduction', 
      'literature_survey',
      'problem_statement',
      'objectives',
      'methodology',
      'results_discussion',
      'conclusion',
      'references'
    ];
  }
}

module.exports = PromptManager;