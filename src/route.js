import { createRouter, createWebHistory } from "vue-router";
import useUsers from "./composables/useUsers";


import goodpage from "./components/goodpage.vue";
import Katalog from "./components/Katalog.vue";
import Login from "./components/login.vue";
import Registration from "./components/registration.vue";
import admin from "./components/admin.vue";
import adminlist from "./components/adminlist.vue";
import adminadd from "./components/adminadd.vue";
import adminedit from "./components/adminedit.vue";
import cart from "./components/cart.vue";

const routes = [
  { path: "/cart", component: cart, name: "cart" },
  { path: "/", component: Katalog, name: "Katalog" },
  { path: "/Login", component: Login, name: "Login" },
  { path: "/Registration", component: Registration, name: "Registration" },
  { path: "/good/:id", component: goodpage, name: "goodpage" },
  {
    path: "/admin",
    component: admin,
    name: "admin",
    meta: { needAdmin: true },
    children: [
      {
        path: "list",
        component: adminlist,
        name: "adminlist"
      },
      {
        path: "add",
        component: adminadd,
        name: "adminadd"
      }
    ]
  },
  {
    path: "/admin/edit/:id",
    component: adminedit,
    name: "adminedit",
    meta: { needAdmin: true }
  }
];

export const router = createRouter({
  history: createWebHistory(),
  routes
});




router.beforeEach((to, from, next) => {
  const user = useUsers();
  const isAuth = user.curUserId.value !== null;
  const currentUser = user.findUser(user.curUserId.value);
  const isAdmin = currentUser && currentUser.role === "admin";

  if (to.meta.needAdmin && !isAdmin) {
    next({ name: "Login" });
  } else if (to.meta.needAuth && !isAuth) {
    next({ name: "Login" });
  } else {
    next();
  }
});
