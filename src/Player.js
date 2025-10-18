import React from 'react';
import { Card } from 'react-bootstrap';
import PropTypes from 'prop-types';

const Player = ({ name, team, nationality, number, age, image }) => {
  const cardStyle = {
    width: '18rem',
    margin: '10px',
    textAlign: 'center',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
  };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={image} alt={name} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Équipe:</strong> {team} <br />
          <strong>Nationalité:</strong> {nationality} <br />
          <strong>Numéro:</strong> {number} <br />
          <strong>Âge:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// Définir les props par défaut
Player.defaultProps = {
  name: "Joueur inconnu",
  team: "Aucune équipe",
  nationality: "Inconnue",
  number: 0,
  age: 0,
  image: "https://via.placeholder.com/150"
};

// Vérifier les types des props
Player.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  number: PropTypes.number,
  age: PropTypes.number,
  image: PropTypes.string
};

export default Player;