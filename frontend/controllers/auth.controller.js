(function (global) {
  "use strict";

  function syncHeader() {
    var MVC = global.DermakorMVC;
    if (!MVC || !MVC.AuthModel || !MVC.AuthView) return;
    var user = MVC.AuthModel.getUser();
    MVC.AuthView.renderHeaderWidget(user, MVC.AuthModel.isAdmin());

    var loginBtn = document.getElementById("btn-mvc-open-auth");
    if (loginBtn && typeof global.abrirModalAuth === "function") {
      loginBtn.addEventListener("click", function () {
        global.abrirModalAuth();
      });
    }
    var logoutBtn = document.getElementById("btn-mvc-logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", handleLogout);
    }
  }

  async function handleLoginSubmit(correo, clave) {
    var MVC = global.DermakorMVC;
    MVC.AuthView.showAuthFeedback("", false);
    try {
      var res = await MVC.AuthModel.login(correo, clave);
      syncHeader();
      return { ok: true, res: res };
    } catch (err) {
      MVC.AuthView.showAuthFeedback(err.message || "Error al iniciar sesión.", false);
      return { ok: false, error: err };
    }
  }

  async function handleRegisterSubmit(payload) {
    var MVC = global.DermakorMVC;
    MVC.AuthView.showAuthFeedback("", false);
    try {
      var res = await MVC.AuthModel.register(payload);
      syncHeader();
      return { ok: true, res: res };
    } catch (err) {
      MVC.AuthView.showAuthFeedback(err.message || "Error al registrar usuario.", false);
      return { ok: false, error: err };
    }
  }

  function handleLogout() {
    var MVC = global.DermakorMVC;
    MVC.AuthModel.logout();
    if (typeof global.usuarioActual !== "undefined") {
      global.usuarioActual = null;
    }
    syncHeader();
    if (typeof global.mostrarToastNotificacion === "function") {
      global.mostrarToastNotificacion("Has cerrado sesión.");
    }
    if (document.body.getAttribute("data-pagina") === "admin") {
      window.location.href = "index.html";
    }
  }

  function init() {
    syncHeader();
  }

  global.DermakorMVC = global.DermakorMVC || {};
  global.DermakorMVC.AuthController = {
    init: init,
    syncHeader: syncHeader,
    handleLoginSubmit: handleLoginSubmit,
    handleRegisterSubmit: handleRegisterSubmit,
    handleLogout: handleLogout
  };
})(window);
