// Mock implementation for project management
// In a real application, this would connect to a database

// In-memory storage for development purposes
let projects = [];
let nextId = 1;

const saveProject = (req, res) => {
  try {
    const { title, domain, projectLevel, technologyStack, dataset, generatedContent } = req.body;
    
    if (!title || !domain || !projectLevel) {
      return res.status(400).json({
        success: false,
        message: 'Title, domain, and project level are required'
      });
    }
    
    const newProject = {
      id: nextId++,
      title,
      domain,
      projectLevel,
      technologyStack: technologyStack || [],
      dataset: dataset || '',
      generatedContent: generatedContent || {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    projects.push(newProject);
    
    res.status(201).json({
      success: true,
      message: 'Project saved successfully',
      data: newProject
    });
  } catch (error) {
    console.error('Error saving project:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving project',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

const getProject = (req, res) => {
  try {
    const { id } = req.params;
    const projectId = parseInt(id);
    
    const project = projects.find(p => p.id === projectId);
    
    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    console.error('Error retrieving project:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving project',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

const getAllProjects = (req, res) => {
  try {
    res.json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    console.error('Error retrieving projects:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving projects',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

const deleteProject = (req, res) => {
  try {
    const { id } = req.params;
    const projectId = parseInt(id);
    
    const projectIndex = projects.findIndex(p => p.id === projectId);
    
    if (projectIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }
    
    const deletedProject = projects.splice(projectIndex, 1)[0];
    
    res.json({
      success: true,
      message: 'Project deleted successfully',
      data: deletedProject
    });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting project',
      error: process.env.NODE_ENV === 'development' ? error.message : {}
    });
  }
};

module.exports = {
  saveProject,
  getProject,
  getAllProjects,
  deleteProject
};