// Exact architectural dimensions extracted from ISI Chennai-Layout Drawing-Option 04-R1.pdf
// All units in meters (1000 mm = 1.0 m)

export const WALL_HEIGHT = 3.0;
export const EXT_WALL_THICKNESS = 0.2;
export const INT_WALL_THICKNESS = 0.14;

// Overall bounding box:
// Area 01 (South): 9075 mm x 5547 mm
// Area 02 (North): 8129 mm x 6149 mm
// Total Depth: 6149 + 5547 = 11696 mm (11.696 m)
// Total Width: 9075 mm (9.075 m)
export const TOTAL_W = 9.075;
export const TOTAL_D = 11.696;

export const AREA2_W = 8.129;
export const AREA2_D = 6.149;

export const AREA1_W = 9.075;
export const AREA1_D = 5.547;

// Coordinate system:
// X: -4.5375 (West edge of Area 01) to +4.5375 (East edge of both areas)
// Z: -5.848 (North edge of Area 02) to +5.848 (South edge of Area 01)
export const X_EAST = TOTAL_W / 2; // +4.5375
export const X_WEST_AREA1 = -TOTAL_W / 2; // -4.5375
export const X_WEST_AREA2 = X_EAST - AREA2_W; // -3.5915 (stepped inward by 0.946m)

export const Z_NORTH = -TOTAL_D / 2; // -5.848
export const Z_SOUTH = TOTAL_D / 2; // +5.848
export const Z_PARTITION = Z_NORTH + AREA2_D; // +0.301
