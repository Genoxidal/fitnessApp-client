import React from 'react';

function WorkoutCard({ workout }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px', margin: '10px 0' }}>
      <h3>{workout.name}</h3>
      <p>Duration: {workout.duration}</p>
      <p>Date: {new Date(workout.dateAdded).toLocaleString()}</p>
      <p>Status: {workout.status ? '✅ Completed' : '⏳ Ongoing'}</p>
    </div>
  );
}

export default WorkoutCard;
