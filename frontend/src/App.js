import React, { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

function App() {
  const [formData, setFormData] = useState({
    title: '',
    domain: '',
    projectLevel: 'major',
    technologyStack: '',
    dataset: '',
    sections: []
  });
  
  const [generatedContent, setGeneratedContent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedSection, setSelectedSection] = useState('');

  const academicSections = [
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTechnologyStackChange = (e) => {
    setFormData(prev => ({
      ...prev,
      technologyStack: e.target.value
    }));
  };

  const handleSectionToggle = (section) => {
    setFormData(prev => {
      const currentSections = [...prev.sections];
      const sectionIndex = currentSections.indexOf(section);
      
      if (sectionIndex > -1) {
        currentSections.splice(sectionIndex, 1);
      } else {
        currentSections.push(section);
      }
      
      return {
        ...prev,
        sections: currentSections
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Prepare the technology stack as an array
      const techStackArray = formData.technologyStack
        .split(',')
        .map(tech => tech.trim())
        .filter(tech => tech.length > 0);
      
      const payload = {
        ...formData,
        technologyStack: techStackArray,
        sections: formData.sections.length > 0 ? formData.sections : academicSections
      };
      
      const response = await axios.post('http://localhost:5000/api/content/generate', payload);
      
      if (response.data.success) {
        setGeneratedContent(response.data.data);
        setSelectedSection(response.data.data.generatedSections[academicSections[0]] ? academicSections[0] : '');
      } else {
        setError(response.data.message || 'Failed to generate content');
      }
    } catch (err) {
      console.error('Error generating content:', err);
      setError(err.response?.data?.message || 'An error occurred while generating content');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      title: '',
      domain: '',
      projectLevel: 'major',
      technologyStack: '',
      dataset: '',
      sections: []
    });
    setGeneratedContent(null);
    setError('');
  };

  return (
    <div className="App">
      <div className="container py-4">
        <header className="mb-5 text-center">
          <h1 className="text-primary">AI-Powered Academic Content Generator</h1>
          <p className="lead">Generate structured project documentation and presentations with AI</p>
        </header>

        <div className="row">
          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-header bg-primary text-white">
                <h3 className="card-title mb-0">Project Details</h3>
              </div>
              <div className="card-body">
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label">Project Title *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your project title"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="domain" className="form-label">Domain *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="domain"
                      name="domain"
                      value={formData.domain}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g., Computer Science, Engineering, Biology"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="projectLevel" className="form-label">Project Level *</label>
                    <select
                      className="form-select"
                      id="projectLevel"
                      name="projectLevel"
                      value={formData.projectLevel}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="mini">Mini Project</option>
                      <option value="major">Major Project</option>
                      <option value="research">Research Project</option>
                    </select>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="technologyStack" className="form-label">Technology Stack</label>
                    <input
                      type="text"
                      className="form-control"
                      id="technologyStack"
                      name="technologyStack"
                      value={formData.technologyStack}
                      onChange={handleTechnologyStackChange}
                      placeholder="e.g., React, Node.js, MongoDB (comma separated)"
                    />
                    <div className="form-text">Separate technologies with commas</div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="dataset" className="form-label">Dataset (Optional)</label>
                    <input
                      type="text"
                      className="form-control"
                      id="dataset"
                      name="dataset"
                      value={formData.dataset}
                      onChange={handleInputChange}
                      placeholder="Describe the dataset used"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Sections to Generate</label>
                    <div className="row">
                      {academicSections.map((section) => (
                        <div className="col-md-6 mb-2" key={section}>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              id={`section-${section}`}
                              checked={formData.sections.includes(section)}
                              onChange={() => handleSectionToggle(section)}
                            />
                            <label className="form-check-label" htmlFor={`section-${section}`}>
                              {section.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="form-text">Leave unchecked to generate all sections</div>
                  </div>

                  <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                    <button
                      type="button"
                      className="btn btn-secondary me-md-2"
                      onClick={handleReset}
                      disabled={loading}
                    >
                      Reset
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Generating...
                        </>
                      ) : (
                        'Generate Content'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-header bg-success text-white">
                <h3 className="card-title mb-0">Generated Content</h3>
              </div>
              <div className="card-body">
                {generatedContent ? (
                  <div>
                    <div className="mb-3">
                      <h5>Project: {generatedContent.title}</h5>
                      <p><strong>Domain:</strong> {generatedContent.domain}</p>
                      <p><strong>Level:</strong> {generatedContent.projectLevel}</p>
                    </div>

                    <div className="mb-3">
                      <label htmlFor="sectionSelect" className="form-label">Select Section</label>
                      <select
                        className="form-select"
                        id="sectionSelect"
                        value={selectedSection}
                        onChange={(e) => setSelectedSection(e.target.value)}
                      >
                        {academicSections
                          .filter(section => generatedContent.generatedSections[section])
                          .map((section) => (
                            <option key={section} value={section}>
                              {section.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </option>
                          ))}
                      </select>
                    </div>

                    {selectedSection && generatedContent.generatedSections[selectedSection] && (
                      <div className="section-content">
                        <h6 className="text-primary">
                          {selectedSection.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </h6>
                        <div className="border p-3 bg-light rounded">
                          <pre className="mb-0" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                            {generatedContent.generatedSections[selectedSection]}
                          </pre>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-5">
                    <div className="mb-3">
                      <i className="fas fa-file-alt fa-3x text-muted"></i>
                    </div>
                    <p className="text-muted">Your generated academic content will appear here</p>
                    <p className="text-muted">Fill in the project details and click "Generate Content"</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;