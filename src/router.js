import Vue from 'vue'
import Router from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import AbhayPage from './components/AbhayPage.vue'

Vue.use(Router)

export default new Router({
  mode: 'history', // same effect as createWebHistory
  routes: [
    { path: '/', component: HelloWorld },
    { path: '/abhay', component: AbhayPage }
  ]
})
