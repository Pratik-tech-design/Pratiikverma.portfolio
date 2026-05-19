/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Howl } from "howler";
import { useEffect, useRef } from "react";

const SOUNDS = {
  gateOpen: "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3",
  click: "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3",
  ambient: "https://assets.mixkit.co/active_storage/sfx/2576/2576-preview.mp3",
};

export function useSoundEffects() {
  const ambientRef = useRef<Howl | null>(null);

  useEffect(() => {
    ambientRef.current = new Howl({
      src: [SOUNDS.ambient],
      loop: true,
      volume: 0.2,
    });

    return () => {
      ambientRef.current?.stop();
    };
  }, []);

  const playGateOpen = () => {
    new Howl({ src: [SOUNDS.gateOpen], volume: 0.5 }).play();
  };

  const playClick = () => {
    new Howl({ src: [SOUNDS.click], volume: 0.4 }).play();
  };

  const startAmbient = () => {
    ambientRef.current?.play();
  };

  return { playGateOpen, playClick, startAmbient };
}
