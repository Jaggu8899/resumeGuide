import React, { createContext, useContext, useState } from 'react';

const ResumeContext = createContext();

export const useResume = () => useContext(ResumeContext);

export const ResumeProvider = ({ children }) => {
  const [resumeData, setResumeData] = useState({
    personal: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      title: '',
      location: '',
      linkedin: '',
      languages: [],
    },
    summary: '',
    experience: [],
    internships: [],
    projects: [],
    hackathons: [],
    education: [],
    skills: [],
    softSkills: [],
    certifications: [],
    settings: {
      template: 'professional',
      color: '#1A91F0',
      spacing: 'normal',
    },
    portfolio: []
  });

  const updatePersonal = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  const updateSummary = (value) => {
    setResumeData(prev => ({ ...prev, summary: value }));
  };

  const addExperience = () => {
    const newExp = { id: Date.now(), company: '', role: '', dates: '', desc: '' };
    setResumeData(prev => ({ ...prev, experience: [...prev.experience, newExp] }));
  };

  const updateExperience = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  const updateSettings = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      settings: { ...prev.settings, [field]: value }
    }));
  };

  const addEducation = () => {
    const newEdu = { id: Date.now(), school: '', degree: '', dates: '', desc: '' };
    setResumeData(prev => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const updateEducation = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    }));
  };

  const removeEducation = (id) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const addSkill = () => {
    const newSkill = { id: Date.now(), name: '', level: 'Intermediate' };
    setResumeData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
  };

  const updateSkill = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(skill => skill.id === id ? { ...skill, [field]: value } : skill)
    }));
  };

  const removeSkill = (id) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill.id !== id)
    }));
  };

  const addProject = () => {
    const newProject = { id: Date.now(), title: '', stack: '', desc: '' };
    setResumeData(prev => ({ ...prev, projects: [...prev.projects, newProject] }));
  };

  const updateProject = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, [field]: value } : p)
    }));
  };

  const removeProject = (id) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id)
    }));
  };

  return (
    <ResumeContext.Provider value={{
      resumeData,
      updatePersonal,
      updateSummary,
      addExperience,
      updateExperience,
      removeExperience: (id) => {
        setResumeData(prev => ({
          ...prev,
          experience: prev.experience.filter(exp => exp.id !== id)
        }));
      },
      addEducation,
      updateEducation,
      removeEducation,
      addSkill,
      updateSkill,
      removeSkill,
      updateSettings,
      removeCertification: (id) => {
        setResumeData(prev => ({ ...prev, certifications: prev.certifications.filter(item => item.id !== id) }));
      },
      addProject,
      updateProject,
      removeProject,
      addInternship: () => {
        const newItem = { id: Date.now(), company: '', role: '', dates: '', desc: '' };
        setResumeData(prev => ({ ...prev, internships: [...prev.internships, newItem] }));
      },
      updateInternship: (id, field, value) => {
        setResumeData(prev => ({
          ...prev,
          internships: prev.internships.map(item => item.id === id ? { ...item, [field]: value } : item)
        }));
      },
      removeInternship: (id) => {
        setResumeData(prev => ({ ...prev, internships: prev.internships.filter(item => item.id !== id) }));
      },
      addHackathon: () => {
        const newItem = { id: Date.now(), title: '', desc: '' };
        setResumeData(prev => ({ ...prev, hackathons: [...prev.hackathons, newItem] }));
      },
      updateHackathon: (id, field, value) => {
        setResumeData(prev => ({
          ...prev,
          hackathons: prev.hackathons.map(item => item.id === id ? { ...item, [field]: value } : item)
        }));
      },
      removeHackathon: (id) => {
        setResumeData(prev => ({ ...prev, hackathons: prev.hackathons.filter(item => item.id !== id) }));
      },
      addCertification: () => {
        const newItem = { id: Date.now(), name: '', issuer: '' };
        setResumeData(prev => ({ ...prev, certifications: [...prev.certifications, newItem] }));
      },
      updateCertification: (id, field, value) => {
        setResumeData(prev => ({
          ...prev,
          certifications: prev.certifications.map(item => item.id === id ? { ...item, [field]: value } : item)
        }));
      },
      setResumeData
    }}>
      {children}
    </ResumeContext.Provider>
  );
};
