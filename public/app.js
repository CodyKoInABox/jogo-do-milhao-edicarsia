import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, get, set, update, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const app = initializeApp({
  apiKey: "XXX",
  authDomain: "XXX",
  databaseURL: "XXX",
  projectId: "XXX"
});

const db = getDatabase(app);

// entrar na sala
window.enterRoom = async () => {
  const room = document.getElementById("room").value;
  const name = document.getElementById("name").value;

  const snapshot = await get(ref(db, "rooms/" + room));

  if (!snapshot.exists()) {
    alert("Sala não existe");
    return;
  }

  const uid = Date.now();

  await set(ref(db, `rooms/${room}/players/${uid}`), {
    name,
    score: 0,
    answer: null
  });

  localStorage.setItem("uid", uid);
  localStorage.setItem("room", room);

  window.location = "/game.html";
};