import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications"
import {Log} from '../middleware/logger'
export function useNotifications(page,filter) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try{
         await Log("frontend","info","hook","Loading notifications");
      const data = await fetchNotifications(page,10,filter==="All"?"":filter);
      setNotifications(data.notifications ?? []);
      setTotal(data.total ?? data.notifications?.length ?? 0);
      const totalItems = data.total ?? data.notifications?.length ?? 0;
      setTotalPages(Math.ceil(totalItems / 10));
     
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
  }, [page,filter]);


  return { notifications, total, totalPages, loading, error};
}
