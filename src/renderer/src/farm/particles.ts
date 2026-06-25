export type Particle = {
  id: number;
  left: number;
  delay: number;
  size: number;
};

export const ambientParticles: Particle[] = Array.from({ length: 18 }, (_, id) => ({
  id,
  left: (id * 37) % 100,
  delay: (id % 9) * 0.7,
  size: 3 + (id % 3)
}));
