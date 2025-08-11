<template>
  <div id="app">
    <nav>
      <router-link to="/">Abhay Page 1</router-link>
      <router-link to="/abhay">Abhay Page 2</router-link>
    </nav>
    <main>
      <router-view></router-view>
    </main>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>

#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  text-align: center;
  color: #2c3e50;
  background: linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
nav {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 15px;
  padding: 15px 20px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  border-bottom: 2px solid rgba(255, 255, 255, 0.2);
}
nav a {
  text-decoration: none;
  font-size: 1rem;
  font-weight: bold;
  padding: 10px 18px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.25);
  color: white;
  transition: all 0.3s ease;
}

nav a:hover {
  background: rgba(255, 255, 255, 0.45);
  transform: translateY(-2px);
}
.router-link-exact-active {
  background: #ff7e5f;
  color: white;
}
main {
  flex: 1;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Responsive design */
@media (max-width: 600px) {
  nav {
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  nav a {
    width: 100%;
    text-align: center;
  }
}
</style>
