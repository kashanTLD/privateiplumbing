type Listener = () => void;

let entered = false;
const listeners = new Set<Listener>();

export function onSiteEnter(listener: Listener) {
  if (entered) {
    listener();
    return () => {};
  }

  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function markSiteEnter() {
  if (entered) return;
  entered = true;
  listeners.forEach((listener) => listener());
  listeners.clear();
}
