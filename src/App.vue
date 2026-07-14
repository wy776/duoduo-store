<template>
  <div id="app">
    <RouterView />
  </div>
</template>

<style lang="scss">
html, body {
  height: 100%;
  overflow-x: hidden;
  overflow-y: scroll;
  touch-action: pan-y;
}

#app {
  height: 100%;
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

</style>

