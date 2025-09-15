import React, { useState } from 'react';
import './ButtonFile.css';

function ButtonFile() {
  const buttons = [
    { text: '1', color: 'linear-gradient(45deg, #6a11cb, #2575fc)' },
    { text: '2', color: 'linear-gradient(45deg, #11998e, #38ef7d)' },
    { text: '3', color: 'linear-gradient(45deg, #fc4a1a, #f7b733)' },
    { text: '4', color: 'linear-gradient(45deg, #764ba2, #667eea)' },
    { text: '5', color: 'linear-gradient(45deg, #ff512f, #f09819)' },
    { text: '6', color: 'linear-gradient(45deg, #43cea2, #185a9d)' },
    { text: '7', color: 'linear-gradient(45deg, #e52d27, #b31217)' },
    { text: '8', color: 'linear-gradient(45deg, #3a1c71, #d76d77, #ffaf7b)' },
    { text: '9', color: 'linear-gradient(45deg, #1d4350, #a43931)' }
  ];

  const characters = ['♣', '♠', '☼', '★', '☀', '☂', '♪', '♥', '☯'];

  const [buttonTexts, setButtonTexts] = useState(buttons.map((button) => button.text));
  const [message, setMessage] = useState('');

  const handleClick = (index) => {
    setButtonTexts((prevTexts) => {
      const newTexts = [...prevTexts];
      newTexts[index] = characters[index];
      return newTexts;
    });

    setMessage(`Vous avez cliqué sur le bouton "${buttons[index].text}"`);
  };

  return (
    <div>
      <div className="button-grid">
        {buttons.map((button, index) => (
          <button
            key={index}
            className="styled-button"
            style={{
              background: button.color
            }}
            onClick={() => handleClick(index)}
          >
            {buttonTexts[index]}
          </button>
        ))}
      </div>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default ButtonFile;
