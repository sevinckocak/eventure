import React, { createContext, useContext, useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";

const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [groupedEvents, setGroupedEvents] = useState({});
  const [flatEvents, setFlatEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "events"));
      const eventsData = [];

      querySnapshot.forEach((doc) => {
        eventsData.push({
          id: doc.id,
          ...doc.data(),
        });
      });

      const grouped = {};
      eventsData.forEach((event) => {
        const category = event.category || "Other";
        if (!grouped[category]) grouped[category] = [];
        grouped[category].push(event);
      });

      setGroupedEvents(grouped);
      setFlatEvents(eventsData);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
    }
  };

  const refreshEvents = () => {
    setLoading(true);
    fetchEvents();
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <EventContext.Provider
      value={{ groupedEvents, flatEvents, loading, refreshEvents }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => useContext(EventContext);
