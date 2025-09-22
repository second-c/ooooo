import { useState, useEffect } from "react";
import { db } from "../services/firebase";
import {
  collection,
  addDoc,
  doc,
  deleteDoc,
  query,
  where,
  updateDoc,
  onSnapshot, // A mágica do tempo real!
} from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext"; // Para pegar o usuário logado

export function useSubjects() {
  const { currentUser } = useAuth();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Se não houver usuário, não faz nada.
    if (!currentUser) {
      setSubjects([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    // Cria a consulta para pegar apenas as matérias do usuário logado
    const subjectsQuery = query(
      collection(db, "subjects"),
      where("userId", "==", currentUser.uid)
    );

    // onSnapshot cria um "listener" que atualiza os dados em tempo real
    const unsubscribe = onSnapshot(subjectsQuery, (snapshot) => {
      const subjectsData = snapshot.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setSubjects(subjectsData);
      setLoading(false);
    });

    // Limpa o listener quando o componente que usa o hook for desmontado
    return () => unsubscribe();
  }, [currentUser]); // Roda o efeito sempre que o usuário mudar

  const addSubject = async (subjectData) => {
    if (!currentUser) return;
    await addDoc(collection(db, "subjects"), {
      ...subjectData,
      userId: currentUser.uid,
    });
  };

  const updateSubject = async (subjectId, updatedData) => {
    const subjectDoc = doc(db, "subjects", subjectId);
    await updateDoc(subjectDoc, updatedData);
  };

  const deleteSubject = async (subjectId) => {
    await deleteDoc(doc(db, "subjects", subjectId));
  };

  // O hook retorna o estado e as funções para o componente usar
  return { subjects, loading, addSubject, updateSubject, deleteSubject };
}