// In LessonPage.jsx

import React from 'react';
import { useParams } from 'react-router-dom';
import { modulesData } from '../studentData/dashboardData';

const LessonPage = () => {
  const { moduleId, lessonId } = useParams();

  // Find the specific module and lesson from your data
  const module = modulesData.find(m => m.id === parseInt(moduleId));
  const lesson = module?.content[parseInt(lessonId) - 1]; 

  if (!lesson || lesson.type !== 'video') {
    return <div>Video lesson not found or is not a video.</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{lesson.title}</h1>
      <p className="text-gray-600 mb-6">{module.title}</p>
      
      {/* The iframe will now correctly get its source from the 'link' property */}
      <div className="video-container" style={{ position: 'relative', paddingBottom: '56.25%', height: '0' }}>
        <iframe
          src={lesson.link} 
          title={lesson.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%' }}
        ></iframe>
      </div>
    </div>
  );
};

export default LessonPage;