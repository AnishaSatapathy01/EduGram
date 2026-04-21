import API from "./api";
import db from "../db/sqlite";

export const syncProgress = () => {
  db.transaction(tx => {
    tx.executeSql("SELECT * FROM progress", [], (_, { rows }) => {
      rows._array.forEach(item => {
        API.post("/sync", item);
      });
    });
  });
};