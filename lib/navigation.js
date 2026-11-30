let routerNavigate;

export function registerNavigation(handler) {
  routerNavigate = handler;
  return () => {
    routerNavigate = undefined;
  };
}

export function navigate(path) {
  if (routerNavigate) routerNavigate(path);
  else window.location.assign(path);
}
