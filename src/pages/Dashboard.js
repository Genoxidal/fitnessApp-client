import React, { useEffect, useState } from 'react';
import API from '../utils/api';
import WorkoutCard from '../components/WorkoutCard';

function Dashboard() {
  const [workouts, setWorkouts] = useState([]);
  const [form, setForm] = useState({ name: '', duration: '' });
  const [showModal, setShowModal] = useState(false);

  // Fetch workouts on load
  useEffect(() => {
    fetchWorkouts();
  }, []);

 const fetchWorkouts = async () => {
  try {
    const res = await API.get('/workouts/getMyWorkouts');
    console.log('Workout API response:', res.data);
    setWorkouts(res.data.workouts);

  } catch (err) {
    console.error(err);
  }
};
  const addWorkout = async (e) => {
    e.preventDefault();
    try {
      await API.post('/workouts/addWorkout', form);
      setForm({ name: '', duration: '' });
      setShowModal(false);
      fetchWorkouts();
    } catch (err) {
      console.error(err);
    }
  };

  console.log("Final workouts state:", workouts);

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Workouts</h2>

      <button id="addWorkout" onClick={() => setShowModal(true)}>
        Add Workout
      </button>

      {/* Modal */}
      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
          justifyContent: 'center', alignItems: 'center'
        }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', width: '300px' }}>
            <h3>Add Workout</h3>
            <form onSubmit={addWorkout}>
              <input
                type="text"
                placeholder="Workout Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <br />
              <input
                type="text"
                placeholder="Duration"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                required
              />
              <br />
              <button type="submit">Save</button>
              <button type="button" onClick={() => setShowModal(false)}>Cancel</button>
            </form>
          </div>
        </div>
      )}

      <div>
        {Array.isArray(workouts) && workouts.map((w) => (
  <WorkoutCard key={w._id} workout={w} />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
