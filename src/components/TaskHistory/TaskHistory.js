import React, { useState, useEffect } from 'react';
import './TaskHistory.css';
import { db } from '../../firebaseConfig';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

const TaskHistory = () => {
  const [completedTasks, setCompletedTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);

  // 🔹 Cargar tareas completadas
  useEffect(() => {
    const completedRef = collection(db, "completedTasks");
    const q = query(completedRef, orderBy("completedAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCompletedTasks(tasks);
    });

    return () => unsubscribe();
  }, []);

  // 🔹 Cargar tareas eliminadas
  useEffect(() => {
    const deletedRef = collection(db, "deletedTasks");
    const q = query(deletedRef, orderBy("deletedAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setDeletedTasks(tasks);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="task-history-container">
      <h2>Historial de Tareas</h2>

      <section>
        <h3>Tareas Completadas</h3>
        <ul>
          {completedTasks.map(task => (
            <li key={task.id}>
              {task.text} - Completada: {task.completedAt?.toDate().toLocaleString("es-MX")}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Tareas Eliminadas</h3>
        <ul>
          {deletedTasks.map(task => (
            <li key={task.id}>
              {task.text} - Eliminada: {task.deletedAt?.toDate().toLocaleString("es-MX")}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default TaskHistory;
