import React, { useState, useEffect } from 'react';
import './TodoList.css';
import TodoItem from '../TodoItem/TodoItem';
import { db } from '../../firebaseConfig';
import { 
  collection, query, orderBy, onSnapshot, addDoc, 
  doc, updateDoc, deleteDoc, serverTimestamp, getDocs 
} from "firebase/firestore";

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [completedTasks, setCompletedTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);

  // --- LEER TAREAS ACTIVAS ---
  useEffect(() => {
    const collectionRef = collection(db, "tasks");
    const q = query(collectionRef, orderBy("createdAt", "asc"));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const newTasks = [];
      querySnapshot.forEach((docSnap) => {
        newTasks.push({ ...docSnap.data(), id: docSnap.id });
      });
      setTasks(newTasks);
    });

    return () => unsubscribe();
  }, []);

  // --- LEER HISTORIAL DE COMPLETADAS ---
  useEffect(() => {
    const completedRef = collection(db, "completedTasks");
    const q = query(completedRef, orderBy("completedAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setCompletedTasks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, []);

  // --- LEER HISTORIAL DE ELIMINADAS ---
  useEffect(() => {
    const deletedRef = collection(db, "deletedTasks");
    const q = query(deletedRef, orderBy("deletedAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setDeletedTasks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, []);

  // --- AÑADIR TAREA ---
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    await addDoc(collection(db, "tasks"), {
      text: inputValue,
      isComplete: false,
      createdAt: serverTimestamp()
    });

    setInputValue('');
  };

  // --- MARCAR / DESMARCAR COMPLETADA ---
  const handleToggleComplete = async (task) => {
    const taskRef = doc(db, "tasks", task.id);

    if (!task.isComplete) {
      // Marcar como completada
      await updateDoc(taskRef, { isComplete: true });

      // Guardar en historial de completadas con taskId
      await addDoc(collection(db, "completedTasks"), {
        taskId: task.id,  // <-- Importante para luego poder eliminarlo
        text: task.text,
        createdAt: task.createdAt,
        completedAt: serverTimestamp()
      });
    } else {
      // Desmarcar completada en tasks
      await updateDoc(taskRef, { isComplete: false });

      // Eliminar del historial de completadas usando taskId
      const completedRef = collection(db, "completedTasks");
      const snapshot = await getDocs(completedRef);
      snapshot.forEach(async (docSnap) => {
        const data = docSnap.data();
        if (data.taskId === task.id) {
          const docRef = doc(db, "completedTasks", docSnap.id);
          await deleteDoc(docRef);
        }
      });
    }
  };

  // --- BORRAR TAREA ---
  const handleDeleteTask = async (task) => {
    const taskRef = doc(db, "tasks", task.id);

    // Guardar en historial de eliminadas
    await addDoc(collection(db, "deletedTasks"), {
      text: task.text,
      createdAt: task.createdAt,
      deletedAt: serverTimestamp()
    });

    // Eliminar de tasks
    await deleteDoc(taskRef);
  };

  return (
    <div className="todo-list-container">
      <h2>Mi Lista de Tareas</h2>

      <form onSubmit={handleAddTask} className="add-task-form">
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Añade una nueva tarea..."
        />
        <button type="submit">Añadir</button>
      </form>

      <ul>
        {tasks.map(task => (
          <TodoItem
            key={task.id}
            task={task}
            onToggleComplete={() => handleToggleComplete(task)} 
            onDeleteTask={() => handleDeleteTask(task)} 
          />
        ))}
      </ul>

      {/* ---------------- HISTORIAL ---------------- */}
      <div className="task-history">
        <h3>Historial de Tareas Completadas</h3>
        <ul>
          {completedTasks.length === 0 && <li>No hay tareas completadas aún.</li>}
          {completedTasks.map(task => (
            <li key={task.id}>
              {task.text} - Completada: {task.completedAt?.toDate().toLocaleString("es-MX")}
            </li>
          ))}
        </ul>

        <h3>Historial de Tareas Eliminadas</h3>
        <ul>
          {deletedTasks.length === 0 && <li>No hay tareas eliminadas aún.</li>}
          {deletedTasks.map(task => (
            <li key={task.id}>
              {task.text} - Eliminada: {task.deletedAt?.toDate().toLocaleString("es-MX")}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoList;
