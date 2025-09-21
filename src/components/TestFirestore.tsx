import React, { useEffect, useState } from "react";
import { db } from "../lib/firebaseConfig";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";

const TestFirestore = () => {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "users")); // ← users コレクション
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setUsers(data);
        console.log("取得データ:", data);
      } catch (error) {
        console.error("Firestore取得エラー:", error);
      }
    };

    fetchUsers();
  }, []);

  const handleAdd = async () => {
    try {
      const docRef = await addDoc(collection(db, "users"), { // ← users コレクション
        name: "テストユーザー",
        email: "test@example.com",
        password: "123456",
        created_at: serverTimestamp(),
        updated_at: serverTimestamp(),
      });
      alert("追加成功: " + docRef.id);
    } catch (error) {
      console.error("Firestore追加エラー:", error);
    }
  };

  return (
    <div>
      <h2>Firestoreユーザーテスト</h2>
      <button onClick={handleAdd}>テストユーザー追加</button>
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.name} ({u.email})</li>
        ))}
      </ul>
    </div>
  );
};

export default TestFirestore;
