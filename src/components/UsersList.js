import React from 'react';
import useFetch from '../hooks/useFetch';

function UsersList() {
  const { data, loading, error, execute } = useFetch('http://localhost:3001/users', {
    autoLoad: true,
  });

  if (loading) return <div>Chargement...</div>;
  if (error)   return <div className="error">{error}</div>;

  return (
    <div className="fetch-basic">
      <h2>Liste des utilisateurs (useFetch)</h2>

      <button onClick={() => execute()} style={{ marginBottom: '16px' }}>
        Rafraîchir
      </button>

      {data && (
        <ul>
          {data.map(user => (
            <li key={user.id}>
              {user.name} ({user.email}) — {user.role}
            </li>
          ))}
        </ul>
      )}

      {data?.length === 0 && <p>Aucun utilisateur trouvé.</p>}
    </div>
  );
}

export default UsersList;