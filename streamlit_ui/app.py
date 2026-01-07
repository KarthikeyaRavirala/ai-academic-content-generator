import streamlit as st
import requests
import json

# Set page configuration
st.set_page_config(
    page_title="AI Academic Content Generator",
    page_icon="🎓",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS for academic styling
st.markdown("""
<style>
    .main-header {
        font-size: 2.5rem;
        color: #1e3d59;
        text-align: center;
        margin-bottom: 2rem;
        font-weight: bold;
    }
    .section-header {
        font-size: 1.5rem;
        color: #1e3d59;
        border-bottom: 2px solid #1e3d59;
        padding-bottom: 0.5rem;
        margin-top: 2rem;
    }
    .generated-content {
        background-color: #f8f9fa;
        padding: 1rem;
        border-radius: 8px;
        border-left: 4px solid #1e3d59;
        margin: 1rem 0;
    }
    .stButton>button {
        background-color: #1e3d59 !important;
        color: white !important;
    }
    .stButton>button:hover {
        background-color: #3a5f7a !important;
    }
</style>
""", unsafe_allow_html=True)

# Main header
st.markdown('<h1 class="main-header">🎓 AI Academic Content Generator</h1>', unsafe_allow_html=True)
st.markdown("Generate structured academic project documentation with AI-powered content generation")

# Sidebar for inputs
with st.sidebar:
    st.header("Project Details")
    
    title = st.text_input("Project Title *", placeholder="Enter your project title")
    domain = st.text_input("Domain *", placeholder="e.g., AI, Web Development, IoT, Cybersecurity")
    
    project_level = st.selectbox(
        "Project Level *",
        ["mini", "major", "research"],
        format_func=lambda x: x.title()
    )
    
    technology_stack = st.text_area(
        "Technology Stack",
        placeholder="Enter technologies separated by commas (e.g., Python, React, Node.js, MongoDB)",
        height=100
    )
    
    dataset = st.text_input(
        "Dataset (Optional)",
        placeholder="Describe the dataset used"
    )
    
    # Section selection
    st.subheader("Sections to Generate")
    sections = {
        'abstract': st.checkbox('Abstract', value=True),
        'introduction': st.checkbox('Introduction', value=True),
        'literature_survey': st.checkbox('Literature Survey', value=True),
        'problem_statement': st.checkbox('Problem Statement', value=True),
        'objectives': st.checkbox('Objectives', value=True),
        'methodology': st.checkbox('Methodology', value=True),
        'results_discussion': st.checkbox('Results & Discussion', value=True),
        'conclusion': st.checkbox('Conclusion', value=True),
        'references': st.checkbox('References', value=True)
    }
    
    # Get selected sections
    selected_sections = [sec for sec, selected in sections.items() if selected]
    
    # Output format
    output_format = st.selectbox(
        "Output Format",
        ["web", "pdf", "ppt", "doc"],
        format_func=lambda x: x.upper()
    )
    
    generate_btn = st.button("Generate Academic Content", type="primary", use_container_width=True)

# Main content area
if generate_btn:
    if not title or not domain:
        st.error("Please fill in the required fields: Project Title and Domain")
    else:
        with st.spinner("Generating academic content... This may take a moment."):
            try:
                # Prepare the payload
                payload = {
                    "title": title,
                    "domain": domain,
                    "projectLevel": project_level,
                    "technologyStack": [tech.strip() for tech in technology_stack.split(",")] if technology_stack else [],
                    "dataset": dataset,
                    "sections": selected_sections,
                    "outputFormat": output_format
                }
                
                # Make API request to backend
                response = requests.post(
                    "http://localhost:5001/api/content/generate",
                    json=payload,
                    headers={"Content-Type": "application/json"}
                )
                
                if response.status_code == 200:
                    result = response.json()
                    if result.get("success"):
                        generated_data = result["data"]
                        
                        # Display project metadata
                        st.success("✅ Content generated successfully!")
                        st.subheader("Project Information")
                        col1, col2, col3 = st.columns(3)
                        col1.metric("Title", generated_data["metadata"]["title"])
                        col2.metric("Domain", generated_data["metadata"]["domain"])
                        col3.metric("Level", generated_data["metadata"]["projectLevel"].title())
                        
                        # Display generated sections
                        st.subheader("Generated Content")
                        
                        for section_key, section_title in [
                            ('abstract', 'Abstract'),
                            ('introduction', 'Introduction'),
                            ('literature_survey', 'Literature Survey'),
                            ('problem_statement', 'Problem Statement'),
                            ('objectives', 'Objectives'),
                            ('methodology', 'Methodology'),
                            ('results_discussion', 'Results & Discussion'),
                            ('conclusion', 'Conclusion'),
                            ('references', 'References')
                        ]:
                            if section_key in generated_data["sections"]:
                                st.markdown(f'<h3 class="section-header">{section_title}</h3>', unsafe_allow_html=True)
                                st.markdown(f'<div class="generated-content">{generated_data["sections"][section_key]}</div>', unsafe_allow_html=True)
                    else:
                        st.error(f"Error: {result.get('message', 'Unknown error')}")
                else:
                    st.error(f"API Error: {response.status_code} - {response.text}")
                    
            except requests.exceptions.ConnectionError:
                st.error("❌ Cannot connect to the backend server. Please make sure the Node.js server is running on port 5001.")
            except Exception as e:
                st.error(f"❌ An error occurred: {str(e)}")
else:
    # Display welcome message
    st.info("👆 Please fill in the project details in the sidebar and click 'Generate Academic Content'")
    
    # Show example
    st.subheader("Example Input")
    st.markdown("""
    - **Title**: "AI-Powered Sentiment Analysis for Social Media"
    - **Domain**: "Artificial Intelligence"
    - **Level**: "Major Project"
    - **Tech Stack**: "Python, TensorFlow, Scikit-learn, Flask"
    - **Dataset**: "Twitter sentiment dataset with 1.6M tweets"
    """)

# Footer
st.markdown("---")
st.markdown("*AI-Powered Academic Content Generator - Connecting complex AI with real-world impact*")