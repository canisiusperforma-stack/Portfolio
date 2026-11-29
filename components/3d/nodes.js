/** Nœuds technologiques flottants autour de la sphère neuronale. */
export const ORBIT_NODES = [
  { id: "python", label: "Python", color: "#3B82F6", radius: 3.15, speed: 0.13, phase: 0.2, tilt: 0.55 },
  { id: "docker", label: "Docker", color: "#00E5FF", radius: 3.45, speed: -0.1, phase: 1.9, tilt: -0.4 },
  { id: "kubernetes", label: "Kubernetes", color: "#8B5CF6", radius: 3.25, speed: 0.09, phase: 3.4, tilt: 0.75 },
  { id: "mlflow", label: "MLflow", color: "#F8FAFC", radius: 3.55, speed: -0.075, phase: 4.8, tilt: -0.65 },
];

/** Retourne la position d'un nœud à un instant donné. */
export function nodePosition(node, time, target) {
  const angle = time * node.speed + node.phase;
  target.set(
    Math.cos(angle) * node.radius,
    Math.sin(angle * 1.3) * node.tilt,
    Math.sin(angle) * node.radius,
  );
  return target;
}
