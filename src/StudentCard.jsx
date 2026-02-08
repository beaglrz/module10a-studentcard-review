/*Beatriz Galarza
Repo: https://github.com/beaglrz/module10a-studentcard-review*/ 

// This component displays a student profile card. 
//It uses props to display student information and useState controls whether the student's bio is shown or hidden.

import { useState } from 'react';

function StudentCard(props) {

 // Props come from the parent component. This is the child component. It contains the student information to display.
  const { name, major, year, bio, imageUrl } = props;

  // useState lets the component store (remember) data.
  // showBio is the current state value.
  // setShowBio is used to update that value.
  // false is the initial state meaning the bio is initially hidden.
  const [showBio, setShowBio] = useState(false);

  // Toggles the bio visibility when the button is clicked. React re-renders the component automatically when the state changes.
  const toggleBio = () => {
    setShowBio(!showBio);
  };

  return (
    // Student card main container
    <div style={{
      maxWidth: '350px',
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '12px',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
      margin: '20px auto',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
    }}>

      {/* Displays the student's profile image using the imageUrl prop */}
      <img
        src={imageUrl}
        alt={name + "'s profile"}
        style={{
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          objectFit: 'cover',
          marginBottom: '12px'
        }}
      />

      {/* Displays the student's name using the name prop */}
      <h2 style={{ margin: '0', fontSize: '22px' }}>{name}</h2>

      {/* Displays the student's major and year using props */}
      <p style={{ margin: '4px 0', fontSize: '16px' }}>
        {major} – {year}
      </p>

      {/* Button that toggles the bio when clicked. */}
      <button
        onClick={toggleBio}
        style={{
          marginTop: '12px',
          padding: '8px 16px',
          fontSize: '14px',
          borderRadius: '6px',
          border: 'none',
          cursor: 'pointer',
          backgroundColor: '#007BFF',
          color: 'white'
        }}
      >
        {showBio ? 'Hide Bio' : 'Show Bio'}
      </button>

      {/* The bio is only displayed when showBio is true. */}
      {showBio && (
        <p style={{ marginTop: '16px', fontSize: '14px' }}>
          {bio}
        </p>
      )}

    </div>
  );
}

// Exports the component so it can be used in other files
export default StudentCard;