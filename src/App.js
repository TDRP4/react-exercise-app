
import './App.css';
import { useEffect, useState } from 'react';
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from './components/DurationExercise';

function App() {

  const [selectedRepetitionExercise, setRepetitionExercise] = useState(null);
  const [selectedDurationExercise, setDurationExercise] = useState(null);

  if (selectedRepetitionExercise !== null) {
    return <RepetitionExercise exerciseId={selectedRepetitionExercise} goBack={() => setRepetitionExercise(null)} />;
  }

  if (selectedDurationExercise !== null) {
    return <DurationExercise exerciseId={selectedDurationExercise} goBack={() => setDurationExercise(null)} />;
  }

  return (
    <div>
      <h1>Go Do Something!</h1>

      <p>Select an Exercise:</p>

      <button onClick={() => setRepetitionExercise('Push Ups')}>Push Ups</button><br></br>
      <button onClick={() => setDurationExercise('Bicycling')}>Bicycling</button><br></br>
      <button onClick={() => setRepetitionExercise('Jumping Jacks')}>Jumping Jacks</button><br></br>
      <button onClick={() => setDurationExercise('Running')}>Running</button><br></br>
      <button onClick={() => setRepetitionExercise('Sit Ups')}>Sit Ups</button>
    </div>
  );
}

export default App;
