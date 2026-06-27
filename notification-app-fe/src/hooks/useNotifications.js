import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications"
import {Log} from '../middleware/logger'
export function useNotifications() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  useEffect(() => {
    const load = async () => {
      try{
         await Log("frontend","info","hook","Loading notifications");
      const data = await fetchNotifications();
      setNotifications(data.notifications ?? []);
      setTotal(data.total ?? data.notifications?.length ?? 0);
      setTotalPages(data.totalPages ?? 1);
      }
      catch(err)
      {
          setError(err.message);
          await Log("frontend","error","hook",err.message);
      }
      finally{
        setLoading(false);
      }
         
    };

    load();
  }, []);


  return { notifications, total, totalPages, loading, error};
}
