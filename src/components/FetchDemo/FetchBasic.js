import React, { useState, useEffect } from 'react';

function FetchBasic() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'user' });
  const [addStatus, setAddStatus] = useState(''); // '' | 'pending' | 'success' | 'error'

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch('http://localhost:3001/users');

        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError(`Erreur lors de la récupération des utilisateurs: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAddStatus('pending');

    try {
      const response = await fetch('http://localhost:3001/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Erreur HTTP: ${response.status} - ${errorText}`);
      }

      const addedUser = await response.json();
      setUsers(prev => [...prev, addedUser]);          // append to list
      setNewUser({ name: '', email: '', role: 'user' }); // reset form
      setAddStatus('success');
      setTimeout(() => setAddStatus(''), 3000);         // clear after 3s
    } catch (err) {
      setAddStatus('error');
      setError(`Erreur lors de l'ajout de l'utilisateur: ${err.message}`);
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (error)   return <div className="error">{error}</div>;

  return (
    <div className="fetch-basic">
      <h2>Liste des utilisateurs (Fetch basique)</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} ({user.email}) — {user.role}
          </li>
        ))}
      </ul>

      <div className="add-user-form">
        <h3>Ajouter un utilisateur</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Nom :</label>
            <input
              type="text"
              id="name"
              name="name"
              value={newUser.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div>
            <label htmlFor="email">Email :</label>
            <input
              type="email"
              id="email"
              name="email"
              value={newUser.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div>
            <label htmlFor="role">Rôle :</label>
            <select
              id="role"
              name="role"
              value={newUser.role}
              onChange={handleInputChange}
            >
              <option value="user">Utilisateur</option>
              <option value="admin">Administrateur</option>
            </select>
          </div>

          <button type="submit" disabled={addStatus === 'pending'}>
            {addStatus === 'pending' ? 'Ajout en cours...' : 'Ajouter'}
          </button>

          {addStatus === 'success' && (
            <span style={{ color: 'green', marginLeft: '10px' }}>
              Utilisateur ajouté avec succès !
            </span>
          )}
        </form>
      </div>
    </div>
  );
}

export default FetchBasic;