import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { auth, db } from "../config/firebase";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const fetchFavorites = async (uid) => {
    try {
      const favRef = collection(db, "users", uid, "favorites");
      const snapshot = await getDocs(favRef);
      const favEvents = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setFavorites(favEvents);
    } catch (error) {
      console.error("Favoriler alınırken hata:", error);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const uid = firebaseUser.uid;
          const docRef = doc(db, "users", uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const userData = docSnap.data();
            setUser({ uid, ...userData });
            if (userData.role === "user") {
              await fetchFavorites(uid);
            } else {
              setFavorites([]);
            }
          } else {
            console.warn("Firestore'da kullanıcı bulunamadı.");
          }
        } catch (err) {
          console.error("Kullanıcı bilgileri alınırken hata oluştu:", err);
        }
      } else {
        setUser(null);
        setFavorites([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const refreshFavorites = () => {
    if (user?.uid && user.role === "user") {
      fetchFavorites(user.uid);
    }
  };

  return (
    <UserContext.Provider
      value={{ user, favorites, refreshFavorites, setUser }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
