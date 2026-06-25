export const farmTiles = Array.from({ length: 8 }, (_, row) =>
  Array.from({ length: 12 }, (_, column) => ({ row, column }))
);
