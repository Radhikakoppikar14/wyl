/** Media-slot contracts. Change `src` (and `alt`) to swap a picture; the box size comes from `aspect`, so nothing shifts. */
export type MediaAspect = '16:9' | '4:3' | '3:2';

/** `settle` eases in with a slight zoom, `fade` only cross-fades, `none` is static. */
export type MotionPreset = 'settle' | 'fade' | 'none';

interface MediaBase {
  id: string;
  /** `null` renders a plain tinted tile with the caption. */
  src: string | null;
  alt: string;
  aspect: MediaAspect;
  caption: string;
  motionPreset: MotionPreset;
  /** CSS object-position, for keeping faces in frame. */
  position?: string;
}

export interface ImageSlot extends MediaBase {
  type: 'image';
}

export interface VideoSlot extends MediaBase {
  type: 'video';
  /** Still shown before playback and under reduced motion. */
  poster: string;
}

export type MediaSlot = ImageSlot | VideoSlot;