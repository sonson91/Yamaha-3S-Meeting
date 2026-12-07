<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCF7GGjTkoljbyNxcoAWHtWnl-7Mb24CWc",
    authDomain: "yamaha-3s-meeting.firebaseapp.com",
    projectId: "yamaha-3s-meeting",
    storageBucket: "yamaha-3s-meeting.firebasestorage.app",
    messagingSenderId: "545517248596",
    appId: "1:545517248596:web:987b74d7cb49f6db2f0dc1",
    measurementId: "G-CLEKK39LCN"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>
