import { useState, useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { FiUpload, FiDownload, FiPlus, FiX } from 'react-icons/fi';
import './App.css';

function App() {
  const [resume, setResume] = useState({
    name: '',
    email: '',
    phone: '+7',
    position: '',
    experience: 'Нет опыта',
    photo: null,
    skills: []
  });

  const [newSkill, setNewSkill] = useState('');
  const fileInputRef = useRef(null);
  const experienceOptions = [
    'Нет опыта',
    'Менее 1 года',
    '1-3 года',
    '3-5 лет',
    'Более 5 лет'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'phone') {
      if (!value.startsWith('+7') || value.length > 12) return;
      if (!/^\+7\d{0,10}$/.test(value)) return;
    }
    
    setResume({ ...resume, [name]: value });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setResume({ ...resume, photo: event.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !resume.skills.includes(newSkill.trim())) {
      setResume({ ...resume, skills: [...resume.skills, newSkill.trim()] });
      setNewSkill('');
    }
  };

  const removeSkill = (index) => {
    const newSkills = [...resume.skills];
    newSkills.splice(index, 1);
    setResume({ ...resume, skills: newSkills });
  };

  const generatePDF = () => {
    const input = document.getElementById('resume-preview');
    html2canvas(input).then(canvas => {
      const pdf = new jsPDF();
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 210, 297);
      pdf.save('resume.pdf');
    });
  };

  return (
    <div className="app-container">
      <div className="form-section">
        <h2>Заполните данные</h2>
        
        <div className="form-group">
          <label>ФИО:</label>
          <input
            type="text"
            name="name"
            value={resume.name}
            onChange={handleInputChange}
            placeholder="Иван Иванов"
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={resume.email}
            onChange={handleInputChange}
            placeholder="ivan@example.com"
          />
        </div>

        <div className="form-group">
          <label>Телефон:</label>
          <input
            type="tel"
            name="phone"
            value={resume.phone}
            onChange={handleInputChange}
            placeholder="+79991234567"
          />
        </div>

        <div className="form-group">
          <label>Должность:</label>
          <input
            type="text"
            name="position"
            value={resume.position}
            onChange={handleInputChange}
            placeholder="Frontend разработчик"
          />
        </div>

        <div className="form-group">
          <label>Опыт работы:</label>
          <select
            name="experience"
            value={resume.experience}
            onChange={handleInputChange}
          >
            {experienceOptions.map((option, index) => (
              <option key={index} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Фото:</label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoUpload}
            accept="image/*"
            style={{ display: 'none' }}
          />
          <button className="photo-upload-btn" onClick={() => fileInputRef.current.click()}>
            <FiUpload /> {resume.photo ? 'Изменить фото' : 'Загрузить фото'}
          </button>
          {resume.photo && (
            <div className="photo-preview">
              <img src={resume.photo} alt="Preview" />
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Навыки:</label>
          <div className="skill-input">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Добавьте навык"
            />
            <button className="skill-add-btn" onClick={addSkill}>
              <FiPlus />
            </button>
          </div>
          <div className="skills-list">
            {resume.skills.map((skill, index) => (
              <div key={index} className="skill-item">
                {skill}
                <button className="skill-remove-btn" onClick={() => removeSkill(index)}>
                  <FiX />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button className="generate-btn" onClick={generatePDF}>
          <FiDownload /> Скачать резюме (PDF)
        </button>
      </div>

      <div id="resume-preview" className="preview-section">
        <div className="header">
          {resume.photo && <img src={resume.photo} alt="Фото" className="photo" />}
          <div className="header-text">
            <h1>{resume.name || 'Ваше имя'}</h1>
            <h2>{resume.position || 'Должность'}</h2>
          </div>
        </div>

        <div className="section">
          <h3>Контактная информация</h3>
          <p>Email: {resume.email || 'example@email.com'}</p>
          <p>Телефон: {resume.phone || '+79991234567'}</p>
        </div>

        <div className="section">
          <h3>Опыт работы</h3>
          <p>{resume.experience}</p>
        </div>

        <div className="section">
          <h3>Навыки</h3>
          <ul>
            {resume.skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;