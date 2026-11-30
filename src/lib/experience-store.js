let activeNode = null;
const listeners = new Set();

export function getActiveExperienceNode() {
  return activeNode;
}

export function subscribeToExperienceNode(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setActiveExperienceNode(node) {
  const next = node ?? null;

  if (activeNode?.id === next?.id) return;

  activeNode = next;
  listeners.forEach((listener) => listener());
}
