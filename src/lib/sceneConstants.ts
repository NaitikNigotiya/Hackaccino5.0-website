export const STUDIO_COLORS = {
  background: '#080808',
  objectSurface: '#1A1A1A',
  secondarySurface: '#343434',
  secondaryText: '#777777',
  metallicHighlight: '#D4D4D4',
  primaryText: '#FFFFFF',
} as const;

export const TABLE_DIMENSIONS = {
  radius: 3.35,
  thickness: 0.22,
  bevel: 0.06,
  pedestalRadiusTop: 0.72,
  pedestalRadiusBottom: 1.02,
  pedestalHeight: 3.6,
} as const;

export const LAPTOP_DIMENSIONS = {
  width: 3.2,
  depth: 2.2,
  baseThickness: 0.11,
  footHeight: 0.018,
  cornerRadius: 0.055,
  lidHeight: 2.08,
  lidThickness: 0.056,
  lidTiltAngle: -0.26, // ~15° backward tilt from vertical (105° open)
  hingeZ: -1.03,
  screenWidth: 3.04,
  screenHeight: 1.88,
} as const;

export const MUG_DIMENSIONS = {
  outerRadius: 0.42,
  innerRadius: 0.372,
  height: 0.95,
  coffeeLevel: 0.79,
  handleOuterReach: 0.73,
  handleTubeRadius: 0.05,
} as const;

export const PHASE1_LAYOUT = {
  laptopPosition: [-0.36, 0, -0.1] as const,
  laptopRotationY: 0,
  mugPosition: [1.74, 0, 0.58] as const,
  // Rotated so HAIL CSI faces the 3/4 opening camera cleanly while handle sits on the right
  mugRotationY: 0.58,
  // Desktop opening camera frames the table rightward with ~80-85% visible inside the frame
  openingCameraPosition: [5.55, 3.3, 7.65] as const,
  openingCameraTarget: [-2.25, 1.18, 0.15] as const,
  openingCameraFov: 34,
  // Portrait/mobile framing places the table + laptop + mug cleanly in the lower half
  mobileCameraPosition: [5.95, 4.1, 9.45] as const,
  mobileCameraTarget: [0.35, 1.52, 0.08] as const,
  mobileCameraFov: 39,
  // Tablet framing
  tabletCameraPosition: [5.65, 3.55, 8.25] as const,
  tabletCameraTarget: [-0.45, 1.28, 0.1] as const,
  tabletCameraFov: 36,
} as const;

export const STORYBOARD_RANGES = {
  arrivalEnd: 0.1,
  rotationEnd: 0.3,
  alignmentEnd: 0.4,
  immersionEnd: 0.65,
  mugRevealEnd: 0.85,
  experienceEnd: 1.0,
} as const;

export const CINEMATIC_POSES = {
  // Final Y rotation of RotatingTableGroup at end of Scene 02 so laptop faces camera corridor
  alignedTableRotationY: 0.52,
  // Camera distance perpendicular to screenMesh at end of Scene 03 alignment hold
  alignmentDistanceDesktop: 3.45,
  alignmentDistanceTablet: 4.15,
  alignmentDistanceMobile: 4.95,
  // Scene 05–06 digital void camera pose for the floating HAIL CSI mug
  digitalCameraPositionDesktop: [0, 0.62, 3.55] as const,
  digitalCameraTargetDesktop: [0, 0.46, 0] as const,
  digitalCameraFovDesktop: 35,
  // Phase 1 About framing: preserve identical camera distance so mug keeps exact 1:1 visual scale
  aboutCameraPositionDesktop: [0.12, 0.64, 3.55] as const,
  aboutCameraTargetDesktop: [0.14, 0.46, 0] as const,
  aboutCameraFovDesktop: 35,
  digitalCameraPositionMobile: [0, 0.68, 4.35] as const,
  digitalCameraTargetMobile: [0, 0.48, 0] as const,
  digitalCameraFovMobile: 42,
  aboutCameraPositionMobile: [0, 0.72, 4.55] as const,
  aboutCameraTargetMobile: [0, 0.14, 0] as const,
  // FAQ section framing: centered studio lens looking at the plate-free leftward mug
  faqCameraPositionDesktop: [0, 0.52, 4.15] as const,
  faqCameraTargetDesktop: [0, 0.36, 0] as const,
  faqCameraPositionMobile: [0, 0.58, 4.85] as const,
  faqCameraTargetMobile: [0, 0.28, 0] as const,
} as const;

/**
 * Dynamically computes the perspective camera distance along the display normal
 * required so the physical laptop screen completely covers all four viewport edges.
 */
export function computeScreenCoverDistance(
  screenWidth: number,
  screenHeight: number,
  verticalFovDeg: number,
  aspect: number,
  overscanMargin = 0.88,
): number {
  const verticalFovRad = (verticalFovDeg * Math.PI) / 180;
  const tanHalfV = Math.tan(verticalFovRad / 2);
  const horizontalFovRad = 2 * Math.atan(tanHalfV * Math.max(aspect, 0.25));
  const tanHalfH = Math.tan(horizontalFovRad / 2);

  const distanceForWidth = screenWidth / (2 * tanHalfH);
  const distanceForHeight = screenHeight / (2 * tanHalfV);
  const coverDistance = Math.min(distanceForWidth, distanceForHeight);

  // Apply slight overscan margin (< 1 pulls closer) and clamp safely in front of near plane
  return Math.max(0.18, coverDistance * overscanMargin);
}
