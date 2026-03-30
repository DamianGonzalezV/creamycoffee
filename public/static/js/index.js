import Products from "./views/Products.js";

const router = async function () {
  const routes = [
    {
      path: "/",
      view: Products,
    },
    // {
    //   path: "/cart",
    //   view: () => console.log("cart"),
    // },
    // {
    //   path: "/user",
    //   view: () => console.log("user"),
    // },
  ];

  const allRoutesObjects = routes.map((route) => {
    return {
      route: route,
      isMatch: location.pathname === route.path,
    };
  });

  // return the object with the route that is equal to location.pathname
  let match = allRoutesObjects.find((match) => match.isMatch);

  if (!match) {
    return {
      match: routes[0],
      isMatch: true,
    };
  }

  const view = new match.route.view();
  document.querySelector("#app").innerHTML = await view.getHtml();
};

// update the address and add the entry to history
const navigateTo = (url) => {
  history.pushState(null, null, url);
  router();
};

// listen for < > buttons
window.addEventListener("popstate", router);

// When DOM is loaded, run router() and listen for clicks to navigate
document.addEventListener("DOMContentLoaded", () => {
  document.body.addEventListener("click", (e) => {
    if (e.target.matches("[data-link]")) {
      e.preventDefault();
      navigateTo(e.target.href);
    }
  });

  router();
});
